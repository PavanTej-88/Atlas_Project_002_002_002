import requests
import sys
import json
from datetime import datetime

class MentalHealthAPITester:
    def __init__(self, base_url="https://curiosity-map.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.session_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, timeout=30):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=timeout)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=timeout)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout after {timeout}s")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_analyze_endpoint(self):
        """Test thought analysis endpoint"""
        test_data = {
            "thought": "I'm feeling anxious about my upcoming presentation at work. I keep thinking about all the things that could go wrong.",
            "session_id": f"test-session-{datetime.now().strftime('%Y%m%d%H%M%S')}"
        }
        
        success, response = self.run_test(
            "Analyze Thought", 
            "POST", 
            "analyze", 
            200, 
            data=test_data,
            timeout=60  # AI analysis might take longer
        )
        
        if success and response:
            self.session_id = response.get('session_id')
            # Validate response structure
            required_fields = ['analysis', 'thought_patterns', 'mental_health_indicators', 'guidance']
            missing_fields = [field for field in required_fields if field not in response]
            if missing_fields:
                print(f"⚠️  Warning: Missing fields in response: {missing_fields}")
                return False, response
            else:
                print("✅ Response structure is valid")
                return True, response
        
        return success, response

    def test_history_endpoint(self):
        """Test history retrieval endpoint"""
        if not self.session_id:
            print("❌ Skipping history test - no session ID available")
            return False, {}
        
        return self.run_test(
            "Get History", 
            "GET", 
            f"history/{self.session_id}", 
            200
        )

    def test_sessions_endpoint(self):
        """Test sessions list endpoint"""
        return self.run_test("Get Sessions", "GET", "sessions", 200)

    def test_invalid_analyze_request(self):
        """Test analyze endpoint with invalid data"""
        test_data = {
            "thought": "",  # Empty thought
            "session_id": "test-session"
        }
        
        # This should either succeed with validation or return an error
        success, response = self.run_test(
            "Analyze Empty Thought", 
            "POST", 
            "analyze", 
            422,  # Expecting validation error
            data=test_data
        )
        
        # If it doesn't return 422, check if it handles empty input gracefully
        if not success:
            success, response = self.run_test(
                "Analyze Empty Thought (Alternative)", 
                "POST", 
                "analyze", 
                200,  # Maybe it handles empty input gracefully
                data=test_data
            )
        
        return success, response

    def test_nonexistent_history(self):
        """Test history endpoint with non-existent session"""
        return self.run_test(
            "Get Non-existent History", 
            "GET", 
            "history/nonexistent-session-id", 
            200  # Should return empty array
        )

def main():
    print("🧠 Mental Health Analysis API Testing")
    print("=" * 50)
    
    # Setup
    tester = MentalHealthAPITester()
    
    # Run tests
    print("\n📋 Running API Tests...")
    
    # Test 1: Root endpoint
    tester.test_root_endpoint()
    
    # Test 2: Analyze endpoint (main functionality)
    tester.test_analyze_endpoint()
    
    # Test 3: History endpoint
    tester.test_history_endpoint()
    
    # Test 4: Sessions endpoint
    tester.test_sessions_endpoint()
    
    # Test 5: Error handling
    tester.test_invalid_analyze_request()
    
    # Test 6: Non-existent data
    tester.test_nonexistent_history()
    
    # Print results
    print(f"\n📊 Test Results:")
    print(f"   Tests passed: {tester.tests_passed}/{tester.tests_run}")
    print(f"   Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("⚠️  Some tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())