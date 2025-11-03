"""
E2E tests for HRM application using Playwright
Tests the frontend and backend integration
"""

import pytest
from playwright.sync_api import Page, expect
import time

BASE_URL = "http://localhost:5173"  # Vite dev server
API_URL = "http://localhost:8000"


@pytest.fixture(scope="session")
def browser_context_args(browser_context_args):
    return {
        **browser_context_args,
        "viewport": {"width": 1920, "height": 1080},
    }


def test_home_page_loads(page: Page):
    """Test that home page loads successfully"""
    page.goto(BASE_URL)

    # Check for main title
    expect(page.locator("h1")).to_contain_text("Hierarchical Reasoning Model")

    # Check for navigation
    expect(page.locator(".nav-logo")).to_be_visible()
    expect(page.locator(".nav-menu")).to_be_visible()


def test_language_toggle(page: Page):
    """Test language switching between English and Urdu"""
    page.goto(BASE_URL)

    # Click language toggle button
    lang_button = page.locator(".lang-toggle")
    expect(lang_button).to_be_visible()

    # Get initial text
    initial_text = lang_button.inner_text()

    # Click to toggle language
    lang_button.click()

    # Wait for language change
    time.sleep(0.5)

    # Verify text changed
    new_text = lang_button.inner_text()
    assert initial_text != new_text


def test_navigation_links(page: Page):
    """Test that all navigation links work"""
    page.goto(BASE_URL)

    # Test Experiments link
    page.click("text=Experiments")
    expect(page).to_have_url(f"{BASE_URL}/experiments")

    # Test Inference link
    page.click("text=Inference")
    expect(page).to_have_url(f"{BASE_URL}/inference")

    # Test About link
    page.click("text=About")
    expect(page).to_have_url(f"{BASE_URL}/about")

    # Test Home link
    page.click("text=Home")
    expect(page).to_have_url(BASE_URL)


def test_experiments_page(page: Page):
    """Test experiments page functionality"""
    page.goto(f"{BASE_URL}/experiments")

    # Check for experiments title
    expect(page.locator("h1")).to_contain_text("Experiments")

    # Check for create button
    create_button = page.locator("button:has-text('Create Experiment')")
    expect(create_button).to_be_visible()

    # Click create button
    create_button.click()

    # Verify modal appears
    expect(page.locator(".modal")).to_be_visible()

    # Close modal
    page.locator("button:has-text('Cancel')").click()

    # Verify modal closed
    expect(page.locator(".modal")).not_to_be_visible()


def test_inference_page(page: Page):
    """Test inference page elements"""
    page.goto(f"{BASE_URL}/inference")

    # Check for inference title
    expect(page.locator("h1")).to_contain_text("Run Inference")

    # Check for puzzle type selector
    expect(page.locator("select")).to_be_visible()

    # Check for file upload
    expect(page.locator("input[type='file']")).to_be_visible()

    # Check for run button
    expect(page.locator("button:has-text('Run Inference')")).to_be_visible()


def test_about_page(page: Page):
    """Test about page content"""
    page.goto(f"{BASE_URL}/about")

    # Check for main title
    expect(page.locator("h1")).to_be_visible()

    # Check for sections
    expect(page.locator(".about-section")).to_have_count(6)

    # Check for citation
    expect(page.locator(".citation")).to_be_visible()


def test_responsive_design(page: Page):
    """Test responsive design on mobile"""
    # Set mobile viewport
    page.set_viewport_size({"width": 375, "height": 667})

    page.goto(BASE_URL)

    # Check that navigation is still visible
    expect(page.locator(".navbar")).to_be_visible()

    # Check that content is visible
    expect(page.locator(".hero")).to_be_visible()


def test_api_health_check(page: Page):
    """Test that backend API is running"""
    response = page.request.get(f"{API_URL}/health")
    assert response.status == 200
    data = response.json()
    assert data["status"] == "healthy"


def test_api_puzzle_types(page: Page):
    """Test puzzle types API endpoint"""
    response = page.request.get(f"{API_URL}/api/v1/puzzles/types")
    assert response.status == 200
    data = response.json()
    assert "types" in data
    assert len(data["types"]) > 0


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
