import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanLabel, describeClick } from './clarity.js';

test('call and WhatsApp links are left to the layout listener', () => {
  assert.equal(describeClick({ tag: 'a', href: 'tel:+16452487305', text: 'Call' }), null);
  assert.equal(describeClick({ tag: 'a', href: 'https://wa.me/16452487305?text=Hi', text: 'WhatsApp' }), null);
  assert.equal(describeClick({ tag: 'a', href: '/fleet', cta: 'cta_band', text: 'Fleet' }), null);
});

test('links are named by where they sit and where they go', () => {
  assert.deepEqual(describeClick({ tag: 'a', href: '/fleet', text: 'Fleet', inNav: true }), { name: 'nav_click', label: 'Fleet', to: '/fleet' });
  assert.deepEqual(describeClick({ tag: 'a', href: '/privacy', text: 'Privacy Policy', inFooter: true }), { name: 'footer_click', label: 'Privacy Policy', to: '/privacy' });
  assert.deepEqual(describeClick({ tag: 'a', href: '/cars/lamborghini-huracan-sto', text: 'Compare with the Huracán STO →' }), { name: 'car_link_click', label: 'Compare with the Huracán STO', to: '/cars/lamborghini-huracan-sto' });
  assert.deepEqual(describeClick({ tag: 'a', href: 'https://www.lussarocollection.com/pricing', text: 'Full rate card' }), { name: 'link_click', label: 'Full rate card', to: '/pricing' });
  assert.deepEqual(describeClick({ tag: 'a', href: '#reviews', text: 'Read reviews' }), { name: 'jump_click', label: 'Read reviews', to: '#reviews' });
  assert.deepEqual(describeClick({ tag: 'a', href: 'https://g.page/r/abc/review', text: 'Read our reviews on Google' }), { name: 'outbound_click', label: 'Read our reviews on Google', to: 'g.page' });
});

test('FAQ opens count, closes do not', () => {
  assert.deepEqual(describeClick({ tag: 'summary', text: 'What is the security deposit? +' }), { name: 'faq_open', label: 'What is the security deposit?' });
  assert.equal(describeClick({ tag: 'summary', text: 'What is the security deposit?', detailsOpen: true }), null);
});

test('buttons: submit carries the form, others use aria-label first', () => {
  assert.deepEqual(describeClick({ tag: 'button', submit: true, text: 'Check Availability', formId: 'car-booking' }), { name: 'submit_click', label: 'Check Availability', form: 'car-booking' });
  assert.deepEqual(describeClick({ tag: 'button', text: '›', ariaLabel: 'Next photo' }), { name: 'button_click', label: 'Next photo' });
});

test('labels are tidy and capped', () => {
  assert.equal(cleanLabel('  ◆ View in 3D\n  & AR  '), 'View in 3D & AR');
  assert.equal(cleanLabel('x'.repeat(100)).length, 60);
});
