'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DISCLAIMER, formatCourseSummary, formatIndexSummary } from './calculation';
import {
  CourseHandicapModule,
  HandicapIndexModule,
} from './GolfHandicapModules';
import {
  createBlankCourseInput,
  createBlankIndexInput,
  createDefaultCourseInput,
  createDefaultIndexInput,
  type CourseFieldErrors,
  type CourseHandicapInput,
  type CourseHandicapResult,
  type HandicapIndexInput,
  type HandicapIndexResult,
  type IndexFieldErrors,
} from './types';
import {
  addRound,
  evaluateCourseHandicap,
  evaluateHandicapIndex,
  removeRound,
} from './validation';

export function GolfHandicapCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const [course, setCourse] = React.useState<CourseHandicapInput>(() =>
    createDefaultCourseInput(),
  );
  const [courseErr, setCourseErr] = React.useState<CourseFieldErrors>({});
  const [courseRes, setCourseRes] =
    React.useState<CourseHandicapResult | null>(null);

  const [index, setIndex] = React.useState<HandicapIndexInput>(() =>
    createDefaultIndexInput(),
  );
  const [indexErr, setIndexErr] = React.useState<IndexFieldErrors>({});
  const [indexRes, setIndexRes] = React.useState<HandicapIndexResult | null>(
    null,
  );

  const runCourse = () => {
    const e = evaluateCourseHandicap(course);
    setCourseErr(e.errors);
    setCourseRes(e.result);
  };
  const runIndex = () => {
    const e = evaluateHandicapIndex(index);
    setIndexErr(e.errors);
    setIndexRes(e.result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const parts = [
    courseRes ? formatCourseSummary(courseRes, '') : null,
    indexRes && Number.isFinite(indexRes.handicapIndex)
      ? formatIndexSummary(indexRes, '')
      : null,
  ].filter(Boolean);
  const summary = parts.length
    ? [...parts, pageUrl].join('\n')
    : metadata.title;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Golf Handicap Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Course handicap · WHS-style index from recent rounds
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-8 p-4 sm:p-5">
        <CourseHandicapModule
          input={course}
          errors={courseErr}
          result={courseRes}
          onChange={(next) => {
            setCourse(next);
            if (courseRes) setCourseRes(null);
          }}
          onCalculate={runCourse}
          onClear={() => {
            setCourse(createBlankCourseInput());
            setCourseErr({});
            setCourseRes(null);
          }}
        />
        <HandicapIndexModule
          input={index}
          errors={indexErr}
          result={indexRes}
          onChange={(next) => {
            setIndex(next);
            if (indexRes) setIndexRes(null);
          }}
          onAdd={() => {
            setIndex(addRound(index));
            setIndexRes(null);
          }}
          onRemove={(id) => {
            setIndex(removeRound(index, id));
            setIndexRes(null);
          }}
          onCalculate={runIndex}
          onClear={() => {
            setIndex(createBlankIndexInput());
            setIndexErr({});
            setIndexRes(null);
          }}
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            setCourse(createDefaultCourseInput());
            setCourseErr({});
            setCourseRes(null);
            setIndex(createDefaultIndexInput());
            setIndexErr({});
            setIndexRes(null);
          }}
          onClear={() => {
            setCourse(createBlankCourseInput());
            setCourseErr({});
            setCourseRes(null);
            setIndex(createBlankIndexInput());
            setIndexErr({});
            setIndexRes(null);
          }}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
