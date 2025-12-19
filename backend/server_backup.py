import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Configure Gemini AI
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    print("WARNING: GEMINI_API_KEY not found in environment variables")
else:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-pro')

# In-memory storage for sessions
sessions = {}

@app.route('/api', methods=['GET'])
def api_root():
    return jsonify({
        "message": "Mental Health Analysis API",
        "version": "1.0",
        "endpoints": {
            "/api/analyze": "POST - Analyze a thought",
            "/api/history/<session_id>": "GET - Get session history",
            "/api/sessions": "GET - List all sessions"
        }
    })

@app.route('/api/analyze', methods=['POST'])
def analyze_thought():
    try:
        data = request.json
        thought = data.get('thought', '').strip()
        session_id = data.get('session_id', f"session-{datetime.now().strftime('%Y%m%d%H%M%S')}")
        
        if not thought:
            return jsonify({"error": "Thought cannot be empty"}), 422
        
        # Create AI prompt for mental health analysis
        analysis_prompt = f"""You are a compassionate mental health AI assistant. Analyze the following thought and provide:

1. A brief, empathetic analysis (2-3 sentences)
2. Identify 2-3 thought patterns (e.g., "Positive outlook", "Emotional awareness", "Self-compassion", "Worry", "Negative self-talk")
3. Mental health indicators with levels (e.g., {{"Positive": "high", "Anxiety": "low", "Stress": "medium"}})
4. Supportive guidance (2-3 sentences with actionable advice)

Thought: "{thought}"

Format your response as JSON with these exact keys:
{{
  "analysis": "your empathetic analysis here",
  "thought_patterns": ["pattern1", "pattern2"],
  "mental_health_indicators": {{"indicator": "level"}},
  "guidance": "your supportive guidance here"
}}"""

        # Call Gemini AI
        if GEMINI_API_KEY:
            try:
                response = model.generate_content(analysis_prompt)
                ai_response = response.text
                
                # Try to parse JSON from response
                import json
                # Remove markdown code blocks if present
                ai_response = ai_response.replace('```json', '').replace('```', '').strip()
                result = json.loads(ai_response)
                
            except Exception as e:
                print(f"AI Error: {e}")
                # Fallback if AI fails
                result = generate_fallback_analysis(thought)
        else:
            result = generate_fallback_analysis(thought)
        
        # Add metadata
        result['session_id'] = session_id
        result['timestamp'] = datetime.now().isoformat()
        result['thought'] = thought
        
        # Store in session history
        if session_id not in sessions:
            sessions[session_id] = []
        sessions[session_id].append(result)
        
        return jsonify(result)
        
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500

def generate_fallback_analysis(thought):
    """Fallback analysis if AI is not available"""
    # Simple keyword-based analysis
    thought_lower = thought.lower()
    
    # Detect sentiment
    positive_words = ['happy', 'great', 'good', 'excited', 'wonderful', 'amazing', 'love', 'joy']
    negative_words = ['sad', 'anxious', 'worried', 'stressed', 'scared', 'angry', 'upset', 'bad']
    
    positive_count = sum(1 for word in positive_words if word in thought_lower)
    negative_count = sum(1 for word in negative_words if word in thought_lower)
    
    if positive_count > negative_count:
        return {
            "analysis": "You seem to be in a positive emotional state. That's wonderful to hear! Positive emotions can have great benefits for your overall well-being.",
            "thought_patterns": ["Positive outlook", "Emotional awareness"],
            "mental_health_indicators": {
                "Positive": "high",
                "Stress": "low"
            },
            "guidance": "Keep nurturing these positive feelings. Continue the activities and thoughts that bring you joy. Consider journaling to remember what makes you feel good."
        }
    elif negative_count > positive_count:
        return {
            "analysis": "I notice you might be experiencing some challenging emotions. It's completely normal to have difficult feelings, and acknowledging them is an important first step.",
            "thought_patterns": ["Emotional awareness", "Self-reflection"],
            "mental_health_indicators": {
                "Anxiety": "medium",
                "Stress": "medium"
            },
            "guidance": "Remember that difficult feelings are temporary. Try some deep breathing exercises, reach out to someone you trust, or engage in a calming activity. If these feelings persist, consider speaking with a mental health professional."
        }
    else:
        return {
            "analysis": "I hear you. It sounds like you're processing your thoughts and emotions. Taking time to reflect on how you're feeling is a healthy practice.",
            "thought_patterns": ["Self-reflection", "Emotional awareness"],
            "mental_health_indicators": {
                "Balanced": "high",
                "Self-awareness": "high"
            },
            "guidance": "Continue this practice of self-reflection. Consider keeping a regular journal to track your thoughts and feelings over time. This can help you identify patterns and better understand yourself."
        }

@app.route('/api/history/<session_id>', methods=['GET'])
def get_history(session_id):
    if session_id in sessions:
        return jsonify({
            "session_id": session_id,
            "entries": sessions[session_id]
        })
    return jsonify({
        "session_id": session_id,
        "entries": []
    })

@app.route('/api/sessions', methods=['GET'])
def list_sessions():
    return jsonify({
        "sessions": list(sessions.keys()),
        "total": len(sessions)
    })

if __name__ == '__main__':
    print("🧠 Mental Health Analysis API Starting...")
    print(f"✓ Gemini AI: {'Configured' if GEMINI_API_KEY else 'Not configured (using fallback)'}")
    app.run(debug=True, port=5000)