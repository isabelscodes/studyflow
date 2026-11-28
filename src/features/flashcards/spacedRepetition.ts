export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export type ReviewProgress = {
    repetitions: number;
    intervalDays: number;
    easeFactor: number;
};

export type ReviewResult = ReviewProgress & {
    nextReview: string;
};

export function scheduleNextReview(
    progress: ReviewProgress,
    rating: ReviewRating,
    reviewedAt: Date = new Date()
): ReviewResult {
    let { repetitions, intervalDays, easeFactor } = progress;

    const quality: Record<ReviewRating, number> = {
        again: 0,
        hard: 3,
        good: 4,
        easy: 5,
    };

    const score = quality[rating];

    if (score < 3) {
        repetitions = 0;
        intervalDays = 1;
    } else {
        if (repetitions === 0) {
            intervalDays = 1;
        } else if (repetitions === 1) {
            intervalDays = 6;
        } else {
            intervalDays = Math.round(intervalDays * easeFactor);
        }

        repetitions += 1;
    }

    easeFactor = Math.max(
        1.3,
        easeFactor +
        (0.1 - (5 - score) * (0.08 + (5 - score) * 0.02))
    );

    const nextReview = new Date(reviewedAt);
    nextReview.setDate(nextReview.getDate() + intervalDays);

    return {
        repetitions,
        intervalDays,
        easeFactor,
        nextReview: nextReview.toISOString().split('T')[0],
    };
}