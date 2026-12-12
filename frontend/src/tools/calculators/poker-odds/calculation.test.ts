import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { cardIdToIndex, createStandardDeck, parseCardId } from './cards';
import {
  calculatePokerOdds,
  detectStage,
  estimateOutcomeCount,
} from './calculation';
import {
  comparePokerHands,
  evaluateBestHand,
  evaluateFiveCardHand,
  handNameFromValue,
  HAND_CATEGORY,
  categoryOf,
  cardsFromRankSuit,
} from './hand-eval';
import { evaluatePokerOdds } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('poker-odds cards', () => {
  it('builds a unique 52-card deck', () => {
    const deck = createStandardDeck();
    assert.equal(deck.length, 52);
    assert.equal(new Set(deck).size, 52);
    assert.ok(parseCardId('As'));
    assert.equal(cardIdToIndex('2c'), 0);
    assert.equal(cardIdToIndex('As'), 12 + 3 * 13);
  });
});

describe('poker-odds hand evaluator', () => {
  it('ranks all ten categories correctly', () => {
    const royal = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 0],
        ['K', 0],
        ['Q', 0],
        ['J', 0],
        ['T', 0],
      ])
    );
    assert.equal(handNameFromValue(royal), 'Royal Flush');

    const sf = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['9', 1],
        ['8', 1],
        ['7', 1],
        ['6', 1],
        ['5', 1],
      ])
    );
    assert.equal(categoryOf(sf), HAND_CATEGORY.STRAIGHT_FLUSH);

    const quads = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 0],
        ['A', 1],
        ['A', 2],
        ['A', 3],
        ['K', 0],
      ])
    );
    assert.equal(categoryOf(quads), HAND_CATEGORY.FOUR_OF_A_KIND);

    const boat = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['K', 0],
        ['K', 1],
        ['K', 2],
        ['9', 0],
        ['9', 1],
      ])
    );
    assert.equal(categoryOf(boat), HAND_CATEGORY.FULL_HOUSE);

    const flush = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 2],
        ['J', 2],
        ['9', 2],
        ['4', 2],
        ['2', 2],
      ])
    );
    assert.equal(categoryOf(flush), HAND_CATEGORY.FLUSH);

    const straight = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['9', 0],
        ['8', 1],
        ['7', 2],
        ['6', 3],
        ['5', 0],
      ])
    );
    assert.equal(categoryOf(straight), HAND_CATEGORY.STRAIGHT);

    const wheel = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 0],
        ['2', 1],
        ['3', 2],
        ['4', 3],
        ['5', 0],
      ])
    );
    assert.equal(categoryOf(wheel), HAND_CATEGORY.STRAIGHT);

    const trips = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['Q', 0],
        ['Q', 1],
        ['Q', 2],
        ['9', 0],
        ['2', 1],
      ])
    );
    assert.equal(categoryOf(trips), HAND_CATEGORY.THREE_OF_A_KIND);

    const twoPair = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['J', 0],
        ['J', 1],
        ['4', 0],
        ['4', 1],
        ['A', 2],
      ])
    );
    assert.equal(categoryOf(twoPair), HAND_CATEGORY.TWO_PAIR);

    const pair = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['T', 0],
        ['T', 1],
        ['A', 2],
        ['K', 3],
        ['2', 0],
      ])
    );
    assert.equal(categoryOf(pair), HAND_CATEGORY.ONE_PAIR);

    const high = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 0],
        ['K', 1],
        ['Q', 2],
        ['J', 3],
        ['9', 0],
      ])
    );
    assert.equal(categoryOf(high), HAND_CATEGORY.HIGH_CARD);

    assert.equal(comparePokerHands(royal, sf), 1);
    assert.equal(comparePokerHands(boat, flush), 1);
    assert.equal(comparePokerHands(wheel, straight), -1);
  });

  it('compares kickers and picks best of seven', () => {
    const pairA =
      // A pair of tens with A kicker vs K kicker on board via 7-card
      evaluateBestHand([
        ...cardsFromRankSuit([
          ['T', 0],
          ['T', 1],
          ['A', 2],
          ['7', 3],
          ['3', 0],
          ['2', 1],
          ['4', 2],
        ]),
      ]);
    const pairK = evaluateBestHand([
      ...cardsFromRankSuit([
        ['T', 2],
        ['T', 3],
        ['K', 0],
        ['7', 1],
        ['3', 1],
        ['2', 2],
        ['4', 3],
      ]),
    ]);
    // Different boards — just ensure seven-card eval returns a pair category
    assert.equal(categoryOf(pairA), HAND_CATEGORY.ONE_PAIR);
    assert.equal(categoryOf(pairK), HAND_CATEGORY.ONE_PAIR);

    const akHigh = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 0],
        ['K', 1],
        ['9', 2],
        ['5', 3],
        ['2', 0],
      ])
    );
    const aqHigh = evaluateFiveCardHand(
      cardsFromRankSuit([
        ['A', 1],
        ['Q', 2],
        ['9', 3],
        ['5', 0],
        ['2', 1],
      ])
    );
    assert.equal(comparePokerHands(akHigh, aqHigh), 1);
  });
});

describe('poker-odds probability engine', () => {
  it('exact river: pocket aces vs random one opponent roughly favored', () => {
    // Board fully known; one unknown opponent → C(45,2)=990 exact
    const result = calculatePokerOdds({
      hero: ['As', 'Ad'],
      board: ['2c', '7d', '9h', 'Jh', 'Kc'],
      opponentCount: 1,
      setOpponentCards: false,
      opponentHoles: [],
      exactThreshold: 100_000,
    });
    assert.equal(result.method, 'exact');
    assert.equal(result.trials, 990);
    assert.ok(result.winPercent > 80);
    assert.ok(
      Math.abs(
        result.winPercent + result.tiePercent + result.losePercent - 100
      ) < 0.05
    );
    assert.ok(result.equityPercent >= result.winPercent - 0.01);
  });

  it('known opponent on river: AA vs KK on dry board', () => {
    const result = calculatePokerOdds({
      hero: ['As', 'Ad'],
      board: ['2c', '7d', '9h', '3s', '8c'],
      opponentCount: 1,
      setOpponentCards: true,
      opponentHoles: [{ cards: ['Kc', 'Kd'] }],
      exactThreshold: 100,
    });
    assert.equal(result.method, 'exact');
    assert.equal(result.trials, 1);
    assert.ok(result.winPercent > 99);
    assert.ok(result.losePercent < 1);
  });

  it('split pot: both play the board nuts', () => {
    // Identical nuts from board — both have same best five from board+any
    // Use same board broadway straight available to both
    const result = calculatePokerOdds({
      hero: ['2c', '3d'],
      board: ['Ah', 'Kh', 'Qh', 'Jh', 'Th'],
      opponentCount: 1,
      setOpponentCards: true,
      opponentHoles: [{ cards: ['2s', '3s'] }],
    });
    assert.equal(result.method, 'exact');
    assert.ok(result.tiePercent > 99);
    assert.ok(Math.abs(result.equityPercent - 50) < 0.1);
  });

  it('monte carlo preflop AA vs 1 is strongly favored', () => {
    const result = calculatePokerOdds({
      hero: ['As', 'Ad'],
      board: [],
      opponentCount: 1,
      setOpponentCards: false,
      opponentHoles: [],
      samples: 8_000,
      seed: 42,
      exactThreshold: 1, // force MC
    });
    assert.equal(result.method, 'montecarlo');
    assert.equal(result.approximate, true);
    // Classic ~85% vs 1 random — allow Monte Carlo noise
    assert.ok(result.equityPercent > 75 && result.equityPercent < 95);
    assert.ok(
      Math.abs(
        result.winPercent + result.tiePercent + result.losePercent - 100
      ) < 0.2
    );
  });

  it('detects stages and validation prompts', () => {
    assert.equal(detectStage(0), 'preflop');
    assert.equal(detectStage(3), 'flop');
    assert.equal(detectStage(4), 'turn');
    assert.equal(detectStage(5), 'river');

    const blank = evaluatePokerOdds(createEmptyInput());
    assert.equal(blank.result, null);
    assert.match(blank.errors.hero ?? '', /Select your own cards/);

    const dup = createEmptyInput();
    dup.hero = ['As', 'As'];
    const d = evaluatePokerOdds(dup);
    assert.ok(d.errors.form || d.errors.hero);

    assert.ok(estimateOutcomeCount(45, 0, [2]) === 990);
  });

  it('worked example literals match engine', () => {
    const result = calculatePokerOdds({
      hero: [...WORKED_EXAMPLE.inputs.hero],
      board: [...WORKED_EXAMPLE.inputs.board],
      opponentCount: WORKED_EXAMPLE.inputs.opponentCount,
      setOpponentCards: WORKED_EXAMPLE.inputs.setOpponentCards,
      opponentHoles: [],
      exactThreshold: WORKED_EXAMPLE.inputs.exactThreshold,
    });
    assert.equal(result.method, WORKED_EXAMPLE.outputs.method);
    assert.equal(result.trials, WORKED_EXAMPLE.outputs.trials);
    assert.equal(result.approximate, WORKED_EXAMPLE.outputs.approximate);
    assert.ok(
      Math.abs(result.winPercent - WORKED_EXAMPLE.outputs.winPercent) < 1e-6,
    );
    assert.ok(
      Math.abs(result.tiePercent - WORKED_EXAMPLE.outputs.tiePercent) < 1e-6,
    );
    assert.ok(
      Math.abs(result.losePercent - WORKED_EXAMPLE.outputs.losePercent) < 1e-6,
    );
    assert.ok(
      Math.abs(result.equityPercent - WORKED_EXAMPLE.outputs.equityPercent) < 1e-6,
    );
  });
});
