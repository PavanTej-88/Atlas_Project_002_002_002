import os
import json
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
    model = genai.GenerativeModel('gemini-1.5-flash')

# In-memory storage
sessions = {}
assessment_history = {}

# Complete Quiz Definitions (keeping your existing QUIZZES dictionary)
QUIZZES = {
    # ... your existing quiz definitions ...
}

@app.route('/api', methods=['GET'])
def api_root():
    return jsonify({
        "message": "Mental Health Analysis API",
        "version": "2.0",
        "endpoints": {
            "/api/analyze": "POST - Analyze a thought",
            "/api/history/<session_id>": "GET - Get session history",
            "/api/sessions": "GET - List all sessions",
            "/api/quizzes": "GET - List available quizzes",
            "/api/quizzes/<quiz_id>": "GET - Get quiz details",
            "/api/quizzes/submit": "POST - Submit quiz answers",
            "/api/quizzes/history/<session_id>": "GET - Get quiz history"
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
        
        # IMPROVED PROMPT - More conversational and empathetic
        analysis_prompt = f"""You are a compassionate, empathetic AI mental health companion. A person has shared this with you:

"{thought}"

Respond with deep empathy and understanding. Your response should:
1. Acknowledge their feelings with genuine compassion (2-3 sentences)
2. Provide practical, immediate coping strategies they can try right now (2-3 specific techniques)
3. Offer perspective or reframing if appropriate
4. Suggest when professional help might be beneficial
5. End with a supportive question or offer to help further

Be conversational, warm, and human-like. Avoid clinical language. Sound like a caring friend who understands mental health.

Then, provide structured analysis in JSON format:
{{
    "analysis": "Your full compassionate response (as described above, 150-200 words)",
    "thought_patterns": ["pattern1", "pattern2", "pattern3"],
    "mental_health_indicators": {{"indicator1": "level", "indicator2": "level"}},
    "guidance": "Brief actionable guidance (2-3 sentences)",
    "crisis_detected": false,
    "suggested_actions": ["action1", "action2", "action3"]
}}

If the thought indicates immediate danger, self-harm, or severe crisis, set "crisis_detected" to true and include crisis resources.

Return ONLY valid JSON."""

        if GEMINI_API_KEY:
            try:
                response = model.generate_content(analysis_prompt)
                clean_text = response.text.replace('```json', '').replace('```', '').strip()
                result = json.loads(clean_text)
                
                # Add crisis resources if needed
                if result.get('crisis_detected', False):
                    result['crisis_resources'] = {
                        "us": "988 Suicide & Crisis Lifeline: Call or text 988 (24/7)",
                        "international": "Find your local helpline at findahelpline.com",
                        "text": "Crisis Text Line: Text HOME to 741741"
                    }
                    
            except Exception as e:
                print(f"AI Error: {e}")
                result = generate_fallback_analysis(thought)
        else:
            result = generate_fallback_analysis(thought)
        
        result.update({
            'session_id': session_id, 
            'timestamp': datetime.now().isoformat(), 
            'thought': thought
        })
        
        if session_id not in sessions:
            sessions[session_id] = []
        sessions[session_id].append(result)
        
        return jsonify(result)
        
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500

# ... keep all your other routes (quizzes, history, etc.) ...

def generate_fallback_analysis(thought):
    """IMPROVED fallback analysis when AI is unavailable"""
    thought_lower = thought.lower()
    
    # Crisis keywords
    crisis_words = ['suicide', 'kill myself', 'end it', 'die', 'hurt myself', 'self-harm']
    anxiety_words = ['panic', 'anxious', 'worried', 'scared', 'fear', 'doom', 'terror']
    depression_words = ['hopeless', 'worthless', 'depressed', 'sad', 'empty', 'numb']
    positive_words = ['happy', 'great', 'good', 'excited', 'wonderful', 'grateful']
    
    crisis_detected = any(word in thought_lower for word in crisis_words)
    has_anxiety = any(word in thought_lower for word in anxiety_words)
    has_depression = any(word in thought_lower for word in depression_words)
    is_positive = any(word in thought_lower for word in positive_words)
    
    if crisis_detected:
        return {
            "analysis": "I'm really concerned about what you've shared. These thoughts can feel overwhelming, but please know that help is available and you don't have to face this alone. Your life has value, even when it doesn't feel that way. Please reach out to a crisis helpline immediately - they have trained counselors available 24/7 who can help you through this moment. You can also go to your nearest emergency room or call emergency services. Would you like me to provide crisis resources for your location?",
            "thought_patterns": ["Crisis ideation", "Severe distress", "Immediate support needed"],
            "mental_health_indicators": {
                "Crisis Level": "high",
                "Immediate Help Needed": "yes"
            },
            "guidance": "Please contact a crisis helpline NOW. Call 988 (US), text HOME to 741741, or visit your nearest emergency room. You deserve support and help is available.",
            "crisis_detected": True,
            "suggested_actions": [
                "Call 988 Suicide & Crisis Lifeline immediately",
                "Text HOME to 741741 (Crisis Text Line)",
                "Go to nearest emergency room",
                "Call a trusted friend or family member right now"
            ]
        }
    
    elif has_anxiety and ('panic' in thought_lower or 'doom' in thought_lower):
        return {
            "analysis": "I hear you, and I'm sorry you're experiencing this sense of panic and doom - that feeling can be incredibly overwhelming. What you're feeling is real and valid. Let's try to bring your nervous system back to calm. First, try this: take a slow breath in for 4 counts, hold for 2, and exhale for 6 counts. Repeat this 3-4 times. Then, use the 5-4-3-2-1 grounding technique: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This panic will pass - you've gotten through every panic moment before, and you'll get through this one too.",
            "thought_patterns": ["Anxiety", "Panic symptoms", "Catastrophic thinking"],
            "mental_health_indicators": {
                "Anxiety": "high",
                "Panic": "moderate-high",
                "Stress": "high"
            },
            "guidance": "Practice grounding techniques and controlled breathing. If panic attacks are frequent, consider speaking with a therapist who specializes in anxiety and CBT.",
            "crisis_detected": False,
            "suggested_actions": [
                "Try 4-2-6 breathing (breathe in 4 sec, hold 2, out 6)",
                "Use 5-4-3-2-1 grounding technique",
                "Reach out to a trusted friend or family member",
                "Consider scheduling an appointment with a therapist"
            ]
        }
    
    elif has_depression:
        return {
            "analysis": "Thank you for sharing this with me. What you're experiencing sounds really difficult, and I want you to know that your feelings are valid. Depression can make everything feel heavier and darker, but it's important to remember that these feelings, while very real, are not permanent truths about you or your life. You're taking a positive step by acknowledging how you feel. Small acts of self-care can help - even just stepping outside for 5 minutes, calling a friend, or doing one tiny task. If you're feeling this way often, talking to a counselor or therapist could provide real support and tools to help you feel better.",
            "thought_patterns": ["Depressive thinking", "Low mood", "Emotional awareness"],
            "mental_health_indicators": {
                "Depression": "moderate",
                "Emotional distress": "moderate",
                "Self-awareness": "high"
            },
            "guidance": "Consider reaching out to a mental health professional. In the meantime, try to maintain basic self-care: sleep, nutrition, and gentle movement can help.",
            "crisis_detected": False,
            "suggested_actions": [
                "Schedule an appointment with a therapist or counselor",
                "Reach out to someone you trust about how you're feeling",
                "Try one small self-care activity today",
                "Practice self-compassion - be as kind to yourself as you would to a friend"
            ]
        }
    
    elif is_positive:
        return {
            "analysis": "I'm so glad to hear you're feeling positive! It's wonderful that you're taking time to acknowledge these good feelings. Recognizing and savoring positive moments is an important part of emotional wellbeing. Consider what's contributing to these feelings - is it a specific activity, person, or mindset? Understanding what brings you joy can help you intentionally create more of these moments in your life.",
            "thought_patterns": ["Positive outlook", "Emotional awareness", "Self-reflection"],
            "mental_health_indicators": {
                "Positive mood": "high",
                "Wellbeing": "good",
                "Self-awareness": "high"
            },
            "guidance": "Keep nurturing these positive feelings. Consider keeping a gratitude journal to track what brings you joy and fulfillment.",
            "crisis_detected": False,
            "suggested_actions": [
                "Journal about what's making you feel good",
                "Share your positive feelings with someone you care about",
                "Think about how to create more moments like this",
                "Practice gratitude - name 3 things you're grateful for today"
            ]
        }
    
    else:
        return {
            "analysis": "Thank you for sharing your thoughts with me. It sounds like you're processing something, and taking time to reflect like this shows self-awareness. Sometimes our thoughts and feelings aren't clearly positive or negative - they're just part of being human and navigating life. If you'd like to explore these thoughts more deeply, I'm here to listen. You might also find it helpful to journal about what you're feeling, or talk with someone you trust.",
            "thought_patterns": ["Self-reflection", "Emotional processing", "Awareness"],
            "mental_health_indicators": {
                "Self-awareness": "high",
                "Emotional balance": "moderate",
                "Reflection": "active"
            },
            "guidance": "Continue practicing self-reflection. Consider journaling regularly to track patterns in your thoughts and emotions.",
            "crisis_detected": False,
            "suggested_actions": [
                "Try journaling to explore your thoughts more deeply",
                "Check in with yourself regularly about how you're feeling",
                "Reach out to a friend for connection",
                "Consider what you need right now to feel supported"
            ]
        }

def generate_fallback_guidance(quiz_id, severity_label, score, max_score):
    # ... keep your existing function ...
    pass

if __name__ == '__main__':
    print("🧠 Mental Health Analysis API Starting...")
    print(f"✓ Gemini AI: {'Configured' if GEMINI_API_KEY else 'Not configured (using fallback)'}")
    print(f"✓ Available Quizzes: {len(QUIZZES)}")
    print(f"  - PHQ-9 (Depression)")
    print(f"  - GAD-7 (Anxiety)")
    print(f"  - PSS-10 (Stress)")
    app.run(debug=True, port=5000)