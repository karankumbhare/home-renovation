import requests
import sys
import json
from datetime import datetime

class RenovationAPITester:
    def __init__(self, base_url="https://renovate-cms.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.created_items = {
            'services': [],
            'testimonials': [],
            'counters': [],
            'hero_banners': []
        }

    def run_test(self, name, method, endpoint, expected_status, data=None, auth_required=False):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if auth_required and self.token:
            headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_detail = response.json()
                    print(f"   Error: {error_detail}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_admin_registration(self):
        """Test admin registration"""
        admin_data = {
            "username": "testadmin",
            "email": "admin@renovate.com",
            "password": "admin123"
        }
        success, response = self.run_test(
            "Admin Registration",
            "POST",
            "auth/register",
            200,
            data=admin_data
        )
        if success and 'access_token' in response:
            self.token = response['access_token']
            print(f"   Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_admin_login(self):
        """Test admin login"""
        login_data = {
            "email": "admin@renovate.com",
            "password": "admin123"
        }
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        if success and 'access_token' in response:
            self.token = response['access_token']
            print(f"   Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_token_verification(self):
        """Test token verification"""
        success, response = self.run_test(
            "Token Verification",
            "GET",
            "auth/verify",
            200,
            auth_required=True
        )
        return success

    def test_hero_banners(self):
        """Test hero banner operations"""
        # Get existing banners
        success, banners = self.run_test(
            "Get Hero Banners",
            "GET",
            "hero",
            200
        )
        
        # Create new banner
        banner_data = {
            "title": "Test Banner",
            "subtitle": "Test Subtitle",
            "cta_text": "Test CTA",
            "cta_link": "/test",
            "background_image": "/test-image.jpg",
            "active": True
        }
        success, response = self.run_test(
            "Create Hero Banner",
            "POST",
            "hero",
            200,
            data=banner_data,
            auth_required=True
        )
        if success and 'id' in response:
            banner_id = response['id']
            self.created_items['hero_banners'].append(banner_id)
            
            # Update banner
            updated_data = banner_data.copy()
            updated_data['title'] = "Updated Test Banner"
            self.run_test(
                "Update Hero Banner",
                "PUT",
                f"hero/{banner_id}",
                200,
                data=updated_data,
                auth_required=True
            )

    def test_services(self):
        """Test service operations"""
        # Get existing services
        success, services = self.run_test(
            "Get Services",
            "GET",
            "services",
            200
        )
        
        # Create new service
        service_data = {
            "number": "07",
            "title": "Test Service",
            "description": "This is a test service description",
            "image": "/test-service.jpg",
            "icon": "test-icon"
        }
        success, response = self.run_test(
            "Create Service",
            "POST",
            "services",
            200,
            data=service_data,
            auth_required=True
        )
        if success and 'id' in response:
            service_id = response['id']
            self.created_items['services'].append(service_id)
            
            # Update service
            updated_data = service_data.copy()
            updated_data['title'] = "Updated Test Service"
            self.run_test(
                "Update Service",
                "PUT",
                f"services/{service_id}",
                200,
                data=updated_data,
                auth_required=True
            )

    def test_testimonials(self):
        """Test testimonial operations"""
        # Get existing testimonials
        success, testimonials = self.run_test(
            "Get Testimonials",
            "GET",
            "testimonials",
            200
        )
        
        # Create new testimonial
        testimonial_data = {
            "client_name": "Test Client",
            "review": "This is a test review for the renovation service",
            "rating": 5,
            "image": "/test-client.jpg",
            "project_type": "Kitchen Renovation"
        }
        success, response = self.run_test(
            "Create Testimonial",
            "POST",
            "testimonials",
            200,
            data=testimonial_data,
            auth_required=True
        )
        if success and 'id' in response:
            testimonial_id = response['id']
            self.created_items['testimonials'].append(testimonial_id)
            
            # Update testimonial
            updated_data = testimonial_data.copy()
            updated_data['client_name'] = "Updated Test Client"
            self.run_test(
                "Update Testimonial",
                "PUT",
                f"testimonials/{testimonial_id}",
                200,
                data=updated_data,
                auth_required=True
            )

    def test_counters(self):
        """Test counter operations"""
        # Get existing counters
        success, counters = self.run_test(
            "Get Counters",
            "GET",
            "counters",
            200
        )
        
        # Create new counter
        counter_data = {
            "label": "Test Projects",
            "value": "100+",
            "icon": "test-icon"
        }
        success, response = self.run_test(
            "Create Counter",
            "POST",
            "counters",
            200,
            data=counter_data,
            auth_required=True
        )
        if success and 'id' in response:
            counter_id = response['id']
            self.created_items['counters'].append(counter_id)
            
            # Update counter
            updated_data = counter_data.copy()
            updated_data['value'] = "150+"
            self.run_test(
                "Update Counter",
                "PUT",
                f"counters/{counter_id}",
                200,
                data=updated_data,
                auth_required=True
            )

    def test_contact_operations(self):
        """Test contact operations"""
        # Get contact info
        success, contact_info = self.run_test(
            "Get Contact Info",
            "GET",
            "contact-info",
            200
        )
        
        # Create contact message
        message_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "555-123-4567",
            "message": "This is a test contact message"
        }
        success, response = self.run_test(
            "Create Contact Message",
            "POST",
            "contact-messages",
            200,
            data=message_data
        )
        
        # Get contact messages (admin only)
        self.run_test(
            "Get Contact Messages",
            "GET",
            "contact-messages",
            200,
            auth_required=True
        )

    def test_page_content(self):
        """Test page content operations"""
        # Get page content
        success, page_content = self.run_test(
            "Get About Page Content",
            "GET",
            "pages/about",
            200
        )
        
        # Update page content
        content_data = {
            "content": {
                "title": "Test About Page",
                "description": "This is test content for the about page"
            }
        }
        self.run_test(
            "Update About Page Content",
            "PUT",
            "pages/about",
            200,
            data=content_data,
            auth_required=True
        )

    def cleanup_test_data(self):
        """Clean up created test data"""
        print("\n🧹 Cleaning up test data...")
        
        # Delete created services
        for service_id in self.created_items['services']:
            self.run_test(
                f"Delete Service {service_id}",
                "DELETE",
                f"services/{service_id}",
                200,
                auth_required=True
            )
        
        # Delete created testimonials
        for testimonial_id in self.created_items['testimonials']:
            self.run_test(
                f"Delete Testimonial {testimonial_id}",
                "DELETE",
                f"testimonials/{testimonial_id}",
                200,
                auth_required=True
            )
        
        # Delete created counters
        for counter_id in self.created_items['counters']:
            self.run_test(
                f"Delete Counter {counter_id}",
                "DELETE",
                f"counters/{counter_id}",
                200,
                auth_required=True
            )
        
        # Delete created hero banners
        for banner_id in self.created_items['hero_banners']:
            self.run_test(
                f"Delete Hero Banner {banner_id}",
                "DELETE",
                f"hero/{banner_id}",
                200,
                auth_required=True
            )

def main():
    print("🚀 Starting Renovation CMS API Testing...")
    tester = RenovationAPITester()

    # Test authentication first
    print("\n" + "="*50)
    print("AUTHENTICATION TESTS")
    print("="*50)
    
    # Try registration first, then login if registration fails
    if not tester.test_admin_registration():
        print("Registration failed, trying login...")
        if not tester.test_admin_login():
            print("❌ Both registration and login failed, stopping tests")
            return 1
    
    if not tester.test_token_verification():
        print("❌ Token verification failed, stopping tests")
        return 1

    # Test all CRUD operations
    print("\n" + "="*50)
    print("CRUD OPERATIONS TESTS")
    print("="*50)
    
    tester.test_hero_banners()
    tester.test_services()
    tester.test_testimonials()
    tester.test_counters()
    tester.test_contact_operations()
    tester.test_page_content()

    # Clean up test data
    tester.cleanup_test_data()

    # Print final results
    print("\n" + "="*50)
    print("TEST RESULTS")
    print("="*50)
    print(f"📊 Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())