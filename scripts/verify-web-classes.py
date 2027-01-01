"""Run against a Vite preview URL. Pass a second argument to save Chromium captures."""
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
    tile = page.locator('.ps-class')
    dialog = page.locator('.class-dialog[open]')
    back = page.get_by_role('button', name='← Tổng quan')
    row = page.locator('[data-slot="1-2"]')

    def snap(name):
        page.evaluate('document.fonts.ready')
        if motion == 'no-preference':
            page.wait_for_timeout(650)
        assert page.evaluate("""() => [...document.querySelectorAll(
            '.ps-bento, .tile-card, .schedule header, dialog[open], .ps-class *'
        )].every(e => e.scrollWidth <= e.clientWidth + 2 || !e.clientWidth)"""), name
        if OUT:
            page.screenshot(path=OUT / f'{width}-{motion}-{name}.png')

    def enter():
        tile.press('Enter')
        dialog.wait_for()
        assert page.url.endswith('#admin-schedule?slot=1-2')
        assert dialog.locator('#class-name').inner_text() == 'Yoga phục hồi'
        assert dialog.locator('#class-when').inner_text().startswith('29/12 · 18:30')
        assert dialog.evaluate('e => e.contains(document.activeElement)')

    def return_to_desk():
        dialog.wait_for(state='detached')
        assert row.evaluate("e => e === document.activeElement")
        assert page.locator('.mix-legend [aria-pressed=true]').get_attribute('data-discipline') == 'Yoga'
        assert page.evaluate("""() => {
            const view = document.querySelector('#screen-viewport').getBoundingClientRect()
            const back = document.querySelector('.schedule header button').getBoundingClientRect()
            const row = document.activeElement.getBoundingClientRect()
            return back.top >= view.top && row.bottom <= view.bottom + 1
        }""")
        back.press('Enter')
        tile.wait_for()
        assert tile.evaluate("e => e === document.activeElement")

    page.goto(BASE + '#admin-dashboard')
    tile.wait_for()
    page.wait_for_selector('.app-splash-overlay', state='detached')
    assert 'VietQR' not in page.inner_text('.ps-bento')
    assert '18:30 · Studio 1' in tile.inner_text() and '7/12 đã đặt' in tile.inner_text()
    assert tile.locator('.ps-seats i').count() == 12
    assert tile.locator('.taken').count() == 7
    snap('dashboard')
    enter()
    assert dialog.locator('[data-attend]').count() == 7
    snap('roster')
    page.keyboard.press('Escape')
    snap('back')
    return_to_desk()

    tile.click()
    page.click('#admin-cancel-class-btn')
    return_to_desk()
    assert 'Đã huỷ' in tile.inner_text() and not tile.locator('.ps-seats').count()
    snap('cancelled')
    enter()
    assert dialog.locator('#save-attendance').is_hidden()
    assert dialog.locator('#admin-cancel-class-btn').inner_text() == 'Khôi phục lớp'
    page.click('#admin-cancel-class-btn')
    return_to_desk()
    assert '7/12 đã đặt' in tile.inner_text()

    page.evaluate("location.hash='class-detail?slot=1-2'")
    page.click('#cd-book-btn')
    page.wait_for_selector('#cd-confirmed-banner')
    page.evaluate("location.hash='admin-dashboard'")
    assert '8/12 đã đặt' in tile.inner_text()
    enter()
    assert dialog.locator('[data-attend]').count() == 8
    dialog.locator('[data-attend="0842"]').select_option('present')
    dialog.locator('[data-attend]').first.select_option('absent')
    page.click('#save-attendance')
    return_to_desk()
    assert '1 có mặt' in tile.inner_text()
    snap('attendance')
    enter()
    assert dialog.locator('[data-attend="0842"]').input_value() == 'present'
    assert dialog.locator('#admin-cancel-class-btn').is_hidden()
    page.keyboard.press('Escape')
    return_to_desk()
    page.evaluate("location.hash='class-detail?slot=1-2'")
    page.click('#cd-cancel-btn')
    page.wait_for_selector('#cd-book-btn')
    page.evaluate("location.hash='admin-dashboard'")
    assert '7/12 đã đặt' in tile.inner_text() and '0 có mặt' in tile.inner_text()
    page.click('.ps-links [data-action=schedule]')
    page.wait_for_selector('.agenda-row')
    assert page.url.endswith('#admin-schedule') and not dialog.count() and not back.count()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        for width, height in [(768, 768), (1366, 768), (1440, 1000)]:
            for motion in ['reduce', 'no-preference']:
                page = browser.new_page(viewport={'width': width, 'height': height}, reduced_motion=motion)
                page.set_default_timeout(7000)
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                try:
                    exercise(page, width, motion)
                    assert not errors, errors
                    print('PASS dashboard, roster, focus, cancel, restore, booking, attendance, PT', width, motion)
                except Exception:
                    print(page.url, errors)
                    if OUT:
                        page.screenshot(path=OUT / 'failure.png')
                    raise
                finally:
                    page.close()
        browser.close()
