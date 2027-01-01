"""Production Chromium checks for the weekly booking breakdown. URL and capture folder are optional."""
from math import cos, sin, tau
from os import environ
from pathlib import Path
from shutil import which
from sys import argv

from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv) > 1 else 'http://localhost:4173').rstrip('/') + '/'
OUT = Path(argv[2]) if len(argv) > 2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def exercise(page, width, motion):
    ring = page.locator('.mix-ring')
    legend = page.locator('.mix-legend')
    rows = page.locator('.agenda-row:visible')
    reset = page.locator('[data-show=all]')

    def snap(name):
        page.evaluate('document.fonts.ready')
        if motion == 'no-preference':
            page.wait_for_timeout(600)
        assert page.evaluate("""() => [...document.querySelectorAll(
          '.schedule, .schedule header, .agenda, .booking-mix, .mix-legend button, .agenda-row'
        )].every(e => !e.clientWidth || e.scrollWidth <= e.clientWidth + 1)""")
        assert ring.evaluate("""e => {
          const box=e.getBoundingClientRect(), viewport=document.querySelector('#screen-viewport').getBoundingClientRect()
          return box.top >= viewport.top && box.bottom < viewport.bottom && Math.abs(box.width-box.height)<1
        }""")
        if OUT:
            page.screenshot(path=OUT / f'{width}-{motion}-{name}.png')

    def check_counts(expected):
        total = sum(expected.values())
        assert ring.locator('strong').inner_text() == str(total)
        assert legend.get_attribute('aria-label').endswith(f'{total} lượt đặt trong tuần')
        assert legend.locator('button').count() == len(expected)
        start = 0
        for name, count in expected.items():
            button = legend.locator(f'[data-discipline="{name}"]')
            assert button.locator('b').inner_text() == str(count)
            assert button.locator('.mix-share').inner_text() == f'{int(100*count/total+0.5)}%'
            assert f'{count} lượt đặt' in button.get_attribute('aria-label')
            arc = ring.locator(f'circle[data-discipline="{name}"]')
            assert arc.get_attribute('pathLength') == str(total)
            assert arc.get_attribute('stroke-dasharray') == f'{count} {total-count}'
            assert int(arc.get_attribute('stroke-dashoffset')) == -start
            start += count

    def selected(name):
        assert page.locator('.mix-legend button[aria-pressed=true]').get_attribute('data-discipline') == name
        assert rows.count() > 0
        assert rows.evaluate_all('(els,n)=>els.every(e=>e.dataset.subject===n)', name)

    page.goto(BASE + '#admin-schedule')
    ring.wait_for()
    page.wait_for_selector('.app-splash-overlay', state='detached')
    original = {'Yoga': 71, 'Zumba': 40, 'Pilates': 48}
    check_counts(original)
    assert rows.count() == 19
    snap('week')
    if width == 1366:
        assert page.locator('[data-slot="1-2"]').evaluate("""e => e.getBoundingClientRect().bottom <=
            document.querySelector('#screen-viewport').getBoundingClientRect().bottom""")
    # Hit the painted midpoint of each wedge, independent of SVG element bounding boxes.
    box = ring.bounding_box()
    start = 0
    for name, count in original.items():
        angle = tau * (start + count/2) / 159
        page.mouse.click(box['x'] + box['width'] * (.5 + .4*sin(angle)),
                         box['y'] + box['height'] * (.5 - .4*cos(angle)))
        start += count
        selected(name)
        assert page.evaluate('document.activeElement.dataset.discipline') == name
        assert rows.evaluate_all('(els)=>els.reduce((n,e)=>n+Number(e.dataset.booked),0)') == count
    snap('pilates')
    page.keyboard.press('Space')
    assert rows.count() == 19 and reset.get_attribute('aria-pressed') == 'true'
    page.locator('[data-show=wait]').click()
    assert rows.count() == 1 and rows.first.get_attribute('data-slot') == '3-1'
    check_counts(original)
    yoga = legend.locator('[data-discipline="Yoga"]')
    yoga.press('Enter')
    selected('Yoga')
    target = page.locator('[data-slot="1-2"]')
    target.press('Enter')
    page.keyboard.press('Escape')
    assert target.evaluate('e=>e===document.activeElement')
    target.press('Enter')
    page.click('#admin-cancel-class-btn')
    selected('Yoga')
    assert target.get_attribute('data-status') == 'cancelled'
    assert target.evaluate('e=>e===document.activeElement')
    check_counts({'Yoga': 64, 'Zumba': 40, 'Pilates': 48})
    snap('cancelled')
    target.click()
    page.click('#admin-cancel-class-btn')
    check_counts(original)
    selected('Yoga')
    target.click()
    page.locator('[data-attend]').first.select_option('present')
    page.click('#save-attendance')
    check_counts(original)
    selected('Yoga')
    reset.click()
    assert rows.count() == 19
    assert not legend.locator('[aria-pressed=true]').count()
    page.evaluate("location.hash='class-detail?slot=1-2'")
    page.click('#cd-book-btn')
    page.wait_for_selector('#cd-confirmed-banner')
    page.evaluate("location.hash='admin-schedule'")
    check_counts({'Yoga': 72, 'Zumba': 40, 'Pilates': 48})
    page.evaluate("location.hash='class-detail?slot=3-1'")
    page.click('#cd-book-btn')
    page.wait_for_selector('#cd-confirmed-banner')
    page.evaluate("location.hash='admin-schedule'")
    check_counts({'Yoga': 72, 'Zumba': 40, 'Pilates': 48})
    assert '4 chờ' in page.inner_text('[data-slot="3-1"]')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        for width, height in [(768, 768), (1366, 768), (1440, 1000), (1100, 680)]:
            for motion in ['reduce', 'no-preference']:
                page = browser.new_page(viewport={'width': width, 'height': height}, reduced_motion=motion)
                page.set_default_timeout(7000)
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                try:
                    exercise(page, width, motion)
                    assert not errors, errors
                    print('PASS proportions, pointer, keyboard, focus, roster and filters', width, motion)
                except Exception:
                    print(page.url, errors)
                    if OUT:
                        page.screenshot(path=OUT / 'failure.png')
                    raise
                finally:
                    page.close()
        browser.close()
