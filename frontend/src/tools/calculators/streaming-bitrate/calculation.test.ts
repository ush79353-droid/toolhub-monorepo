import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildBitrateReferenceTable,
  calculateBandwidthUsage,
  calculateNetworkOverhead,
  calculateRecommendedUploadSpeed,
  calculateRequiredUploadSpeed,
  calculateStreamingSuitability,
  calculateTotalBitrate,
  convertKbpsToMbps,
  convertMbpsToKbps,
  generateStreamingResult,
  toKbps,
} from './calculation';
import { evaluateStreamingBitrate } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('unit conversion', () => {
  it('8 Mbps → 8000 Kbps', () => {
    assert.equal(convertMbpsToKbps(8), 8000);
    assert.equal(toKbps(8, 'Mbps'), 8000);
  });

  it('6000 Kbps → 6 Mbps', () => {
    assert.equal(convertKbpsToMbps(6000), 6);
  });
});

describe('mathematical fixtures', () => {
  it('case 1: 6000 + 160 @ 10% × 1.5', () => {
    const total = calculateTotalBitrate(6000, 160);
    assert.equal(total, 6160);
    const overhead = calculateNetworkOverhead(total, 10);
    assert.equal(overhead, 616);
    const required = calculateRequiredUploadSpeed(total, overhead);
    assert.equal(required, 6776);
    assert.equal(convertKbpsToMbps(required), 6.776);
    const recommended = calculateRecommendedUploadSpeed(required, 1.5);
    assert.equal(recommended, 10164);
    assert.equal(convertKbpsToMbps(recommended), 10.164);
  });

  it('case 2: 3500 + 160 @ 10% × 1.5', () => {
    const total = calculateTotalBitrate(3500, 160);
    assert.equal(total, 3660);
    const overhead = calculateNetworkOverhead(total, 10);
    assert.equal(overhead, 366);
    const required = calculateRequiredUploadSpeed(total, overhead);
    assert.equal(required, 4026);
    assert.equal(convertKbpsToMbps(required), 4.026);
    const recommended = calculateRecommendedUploadSpeed(required, 1.5);
    assert.equal(recommended, 6039);
    assert.equal(convertKbpsToMbps(recommended), 6.039);
  });

  it('case 3: 8 Mbps video + 320 audio', () => {
    const video = toKbps(8, 'Mbps');
    assert.equal(video, 8000);
    const total = calculateTotalBitrate(video, 320);
    assert.equal(total, 8320);
    const overhead = calculateNetworkOverhead(total, 10);
    assert.equal(overhead, 832);
    const required = calculateRequiredUploadSpeed(total, overhead);
    assert.equal(convertKbpsToMbps(required), 9.152);
    const recommended = calculateRecommendedUploadSpeed(required, 1.5);
    assert.equal(convertKbpsToMbps(recommended), 13.728);
  });
});

describe('suitability', () => {
  it('insufficient / limited / good', () => {
    assert.equal(
      calculateStreamingSuitability(3000, 4026, 6039).status,
      'insufficient'
    );
    assert.equal(
      calculateStreamingSuitability(5000, 4026, 6039).status,
      'limited'
    );
    assert.equal(
      calculateStreamingSuitability(10000, 4026, 6039).status,
      'good'
    );
  });

  it('bandwidth usage avoids divide-by-zero', () => {
    assert.equal(calculateBandwidthUsage(4000, 0), null);
    assert.equal(calculateBandwidthUsage(4000, 8000), 50);
  });
});

describe('defaults + reference table', () => {
  it('default 720p fixture evaluates cleanly', () => {
    const { result, errors } = evaluateStreamingBitrate(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.totalBitrateKbps, 3660);
    assert.equal(result!.requiredUploadKbps, 4026);
    assert.equal(result!.recommendedUploadKbps, 6039);
    assert.equal(result!.suitability, 'good');
  });

  it('reference table has 10 rows with finite uploads', () => {
    const rows = buildBitrateReferenceTable();
    assert.equal(rows.length, 10);
    for (const row of rows) {
      assert.ok(row.videoKbps > 0);
      assert.ok(row.requiredUploadMbps > 0);
      assert.ok(row.recommendedUploadMbps > row.requiredUploadMbps);
    }
  });

  it('generateStreamingResult is deterministic', () => {
    const a = generateStreamingResult({
      platform: 'twitch',
      resolution: '1080p',
      frameRate: 60,
      videoBitrateKbps: 6000,
      audioBitrateKbps: 160,
      uploadSpeedKbps: 15000,
      overheadPercent: 10,
      safetyFactor: 1.5,
    });
    const b = generateStreamingResult({
      platform: 'twitch',
      resolution: '1080p',
      frameRate: 60,
      videoBitrateKbps: 6000,
      audioBitrateKbps: 160,
      uploadSpeedKbps: 15000,
      overheadPercent: 10,
      safetyFactor: 1.5,
    });
    assert.deepEqual(a, b);
  });

  it('WORKED_EXAMPLE locked to engine', () => {
    const out = generateStreamingResult(WORKED_EXAMPLE.inputs);
    assert.equal(out.totalBitrateKbps, WORKED_EXAMPLE.outputs.totalBitrateKbps);
    assert.equal(out.overheadKbps, WORKED_EXAMPLE.outputs.overheadKbps);
    assert.equal(
      out.requiredUploadKbps,
      WORKED_EXAMPLE.outputs.requiredUploadKbps
    );
    assert.equal(
      out.recommendedUploadKbps,
      WORKED_EXAMPLE.outputs.recommendedUploadKbps
    );
    assert.equal(
      out.uploadHeadroomKbps,
      WORKED_EXAMPLE.outputs.uploadHeadroomKbps
    );
    assert.ok(
      Math.abs(
        out.bandwidthUsagePercent! -
          WORKED_EXAMPLE.outputs.bandwidthUsagePercent
      ) < 1e-6
    );
    assert.equal(out.suitability, WORKED_EXAMPLE.outputs.suitability);
    assert.equal(
      out.suitabilityLabel,
      WORKED_EXAMPLE.outputs.suitabilityLabel
    );
    assert.equal(
      out.displayRequiredUpload,
      WORKED_EXAMPLE.outputs.displayRequiredUpload
    );
    assert.equal(
      out.displayRecommendedUpload,
      WORKED_EXAMPLE.outputs.displayRecommendedUpload
    );
  });
});
