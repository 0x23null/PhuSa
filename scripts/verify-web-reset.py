"""Verify the toolbar reset against a running built web demo (no real data)."""
from os import environ
from shutil import which
from sys import argv

from playwright.sync_api import sync_playwright


BASE = (argv[1] if len(argv) > 1 else "http://localhost:4173/").rstrip("/") + "/"
OWNED_KEYS = [
    "phusa_demo_name", "phusa_demo_height", "phusa_demo_weight",
    "phusa_demo_goal", "phusa_demo_profile_goal", "phusa_demo_plan",
    "phusa_demo_plan_exercises", "phusa_demo_completed_sessions",
    "phusa_demo_notif_read", "phusa_demo_workoutReminder",
    "phusa_demo_crowdAlerts", "phusa_demo_maintenanceAlerts",
    "phusa_demo_renewalReminder", "phusa_demo_quietHours",
    "phusa_demo_onboarded_v2", "phusa_demo_signed_in",
    "phusa_demo_active_session", "phusa_feedback_v1_PS-2026-0842",
]
PRESERVED = {
    "phusa_nav_variant": "atlas",
    "phusa_staff_riverside_v1": "admin-preserve",
    "phusa_feedback_v1_other-member": "other-preserve",
    "another_app_data": "other-app-preserve",
}


def open_index(page):
    if page.locator("#reopen-index-btn").is_visible():
        page.locator("#reopen-index-btn").click()
    page.locator("#reset-demo-btn").wait_for()


def test_reset(browser):
    page = browser.new_page(viewport={"width": 1366, "height": 768}, reduced_motion="reduce")
    page.set_default_timeout(6000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "?nav=atlas#home-d5")
    page.locator("#d5-start-btn").click()
    page.locator("#minimize-btn").click()
    page.locator("#global-workout-pill-btn").wait_for()
    # A live workout must be gone even after using another screen.
    page.evaluate("location.hash = 'class-detail?slot=3-0'")
    page.locator("#cd-book-btn").click()
    page.locator("#cd-confirmed-banner").wait_for()
    page.evaluate("location.hash = 'my-bookings'")
    page.locator("#upcoming").wait_for()
    assert page.locator("#upcoming .mb-booking-card").count() == 3

    # Seed all remaining persistent demo keys plus unrelated/admin data.
    page.evaluate("""({owned, preserved}) => {
        for (const key of owned) if (!localStorage.getItem(key)) localStorage.setItem(key, 'demo');
        for (const [key, value] of Object.entries(preserved)) localStorage.setItem(key, value);
    }""", {"owned": OWNED_KEYS, "preserved": PRESERVED})
    before = page.evaluate("Object.fromEntries(Object.entries(localStorage))")
    open_index(page)
    assert page.locator("#reset-demo-btn").inner_text() == "Reset"
    assert page.locator("[data-quick-nav=active-workout]").count() == 0
    page.once("dialog", lambda dialog: dialog.dismiss())
    page.locator("#reset-demo-btn").click()
    assert page.evaluate("Object.fromEntries(Object.entries(localStorage))") == before
    assert page.locator("#upcoming .mb-booking-card").count() == 3

    page.once("dialog", lambda dialog: dialog.accept())
    with page.expect_navigation(wait_until="domcontentloaded"):
        page.locator("#reset-demo-btn").click()
    page.locator(".welcome #ob-next-btn").wait_for()
    assert page.locator("#demo-reset-notice").inner_text() == "Đã đặt lại dữ liệu demo"
    assert page.evaluate("Object.fromEntries(Object.entries(localStorage))") == PRESERVED
    assert page.evaluate("sessionStorage.getItem('phusa_web_demo_reset_notice_v1')") is None
    assert page.evaluate("location.hash") == ""
    assert page.locator("#global-workout-pill").is_hidden()

    # Revisit the same booking; only the two default seeded reservations remain.
    page.evaluate("location.hash = 'my-bookings'")
    page.locator("#upcoming").wait_for()
    assert page.locator("#upcoming .mb-booking-card").count() == 2
    page.evaluate("location.hash = 'class-detail?slot=3-0'")
    page.locator("#cd-book-btn").wait_for()
    assert page.locator("#cd-confirmed-banner").is_hidden()
    page.evaluate("location.hash = 'home-d5'")
    page.locator("#d5-start-btn").wait_for()
    assert "Bắt đầu" in page.locator("#d5-start-btn").inner_text()
    assert page.locator("#global-workout-pill").is_hidden()
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as app:
        browser = app.chromium.launch(executable_path=environ.get("PHUSA_CHROMIUM") or which("chromium"))
        try:
            test_reset(browser)
        finally:
            browser.close()
    print("PASS web reset toolbar, cancellation, member storage scope, receipt, onboarding, workout and booking state")
