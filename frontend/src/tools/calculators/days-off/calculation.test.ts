import assert from 'node:assert/strict';
import { formatDaysOffPlainText, getDaysOffInfo } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const res = getDaysOffInfo('us', 'full-time');
  const plain = formatDaysOffPlainText(res);
  assert.match(plain, /not legally entitled/i);
  assert.match(plain, /10 to 15 paid-off days/);
}

{
  const res = getDaysOffInfo('uk', 'full-time');
  assert.match(formatDaysOffPlainText(res), /5\.6 weeks/);
}

{
  const res = getDaysOffInfo('poland', 'part-time');
  assert.match(formatDaysOffPlainText(res), /pro-rated/i);
}

{
  const res = getDaysOffInfo('us', 'freelance');
  assert.match(formatDaysOffPlainText(res), /no federal entitlement/i);
}

{
  const worked = getDaysOffInfo(
    WORKED_EXAMPLE.inputs.country,
    WORKED_EXAMPLE.inputs.contract
  );
  assert.equal(worked.segments.length, WORKED_EXAMPLE.outputs.segments.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.segments.length; i += 1) {
    assert.equal(
      worked.segments[i]!.text,
      WORKED_EXAMPLE.outputs.segments[i]!.text
    );
    assert.equal(
      worked.segments[i]!.emphasis,
      WORKED_EXAMPLE.outputs.segments[i]!.emphasis
    );
  }
  assert.equal(worked.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
}

console.log('days-off calculation.test ok');
