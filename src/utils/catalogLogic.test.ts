import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  buildCampaignUrl,
  filterProducts,
  getBagSummary,
  toggleCompareList,
  updateBagItem,
  validateWaitlistSubmission,
} from './catalogLogic';

test('filterProducts filters by department and search keyword accurately', () => {
  const skincare = filterProducts(PRODUCTS, { department: 'skincare' });
  assert.ok(skincare.length >= 6);
  assert.ok(skincare.every((p) => p.department === 'skincare'));

  const sebamed = filterProducts(PRODUCTS, { search: 'Sebamed' });
  assert.ok(sebamed.length >= 2);
  assert.ok(sebamed.every((p) => p.brand.toLowerCase().includes('sebamed')));

  const none = filterProducts(PRODUCTS, { search: 'nonexistent-xyz-product' });
  assert.equal(none.length, 0);
});

test('toggleCompareList adds up to 3 items, enforces limit, and removes cleanly', () => {
  const r1 = toggleCompareList([], 'p1');
  assert.deepEqual(r1, { ids: ['p1'], status: 'added' });

  const r2 = toggleCompareList(['p1', 'p2', 'p3'], 'p4', 3);
  assert.deepEqual(r2, { ids: ['p1', 'p2', 'p3'], status: 'limit-reached' });

  const r3 = toggleCompareList(['p1', 'p2'], 'p1', 3);
  assert.deepEqual(r3, { ids: ['p2'], status: 'removed' });
});

test('updateBagItem and getBagSummary track quantities and remove at zero', () => {
  let bag = updateBagItem([], 'sebamed-liquid-wash', 1, '400ml');
  bag = updateBagItem(bag, 'sebamed-liquid-wash', 2, '400ml');
  bag = updateBagItem(bag, 'darling-superstar-82', 1, 'Color 1 (Jet Black)');

  const summary = getBagSummary(bag, PRODUCTS);
  assert.equal(summary.totalUnits, 4);
  assert.equal(summary.uniqueItems, 2);
  assert.equal(summary.departmentCounts['skincare'], 3);
  assert.equal(summary.departmentCounts['hair-attachments'], 1);

  bag = updateBagItem(bag, 'darling-superstar-82', -1, 'Color 1 (Jet Black)');
  assert.equal(bag.length, 1);
  assert.equal(getBagSummary(bag, PRODUCTS).totalUnits, 3);
});

test('buildCampaignUrl formats clean UTM tracking links for Nigerian ad networks', () => {
  const url = buildCampaignUrl({
    baseUrl: 'https://nonniescollection.ng/',
    platformId: 'bellanaija-style',
    zoneId: 'south-south',
    campaignSlug: 'Detty December Glow!',
  });
  assert.equal(
    url,
    'https://nonniescollection.ng/?utm_source=bellanaija-style&utm_medium=nigeria_broadcast&utm_campaign=detty-december-glow&utm_region=south-south'
  );
});

test('validateWaitlistSubmission validates Nigerian phone numbers and required fields', () => {
  const invalid = validateWaitlistSubmission({
    fullName: '',
    phone: '12345',
    state: '',
    zoneId: '',
    preferredDepartment: 'skincare',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.state);

  const validLocal = validateWaitlistSubmission({
    fullName: 'Chidinma Okafor',
    phone: '0803 456 7890',
    state: 'Delta',
    zoneId: 'south-south',
    preferredDepartment: 'skincare',
  });
  assert.equal(validLocal.valid, true);

  const validIntl = validateWaitlistSubmission({
    fullName: 'Amina Bello',
    phone: '+2348123456789',
    state: 'FCT Abuja',
    zoneId: 'north-central',
    preferredDepartment: 'fragrances',
  });
  assert.equal(validIntl.valid, true);
});
