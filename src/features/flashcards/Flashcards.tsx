import './flashcards.css';
import type { FormEvent } from 'react';

import { useEffect, useMemo, useState } from 'react';
import {
    BookOpen, Plus, RotateCcw, Sparkles,
    CheckCircle2, Clock, Layers, Trash2
} from 'lucide-react';
import {
    scheduleNextReview,
    type ReviewProgress,
    type ReviewRating
} from './spacedRepetition';

type Flashcard = {
    id: string;
    question: string;
    answer: string;
    course: string;
    progress: ReviewProgress;
    nextReview: string;
};

const STORAGE_KEY = 'studyflow:flashcards';

function todayISO() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function loadCards(): Flashcard[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) as Flashcard[] : [];
    } catch {
        return [];
    }
}

export default function Flashcards() {
    const [cards, setCards] = useState<Flashcard[]>(loadCards);
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [course, setCourse] = useState('');
    const [flipped, setFlipped] = useState(false);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    }, [cards]);

    const dueCards = useMemo(
        () => cards.filter(card => card.nextReview <= todayISO()),
        [cards]
    );

    const currentCard = dueCards[0];

    function addCard(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!question.trim() || !answer.trim()) return;

        const newCard: Flashcard = {
            id: crypto.randomUUID(),
            question: question.trim(),
            answer: answer.trim(),
            course: course.trim() || 'General',
            progress: {
                repetitions: 0,
                intervalDays: 0,
                easeFactor: 2.5,
            },
            nextReview: todayISO(),
        };

        setCards(previous => [...previous, newCard]);
        setQuestion('');
        setAnswer('');
        setCourse('');
    }

    function reviewCard(rating: ReviewRating) {
        if (!currentCard) return;

        const result = scheduleNextReview(
            currentCard.progress,
            rating
        );

        setCards(previous =>
            previous.map(card =>
                card.id === currentCard.id
                    ? {
                        ...card,
                        progress: {
                            repetitions: result.repetitions,
                            intervalDays: result.intervalDays,
                            easeFactor: result.easeFactor,
                        },
                        nextReview: result.nextReview,
                    }
                    : card
            )
        );

        setFlipped(false);
    }

    function deleteCard(id: string) {
        setCards(previous => previous.filter(card => card.id !== id));
        setFlipped(false);
    }

    return (
        <div className="flashcards-page">
            <div className="flashcards-heading">
                <div>
                    <p className="section-kicker">GROW YOUR KNOWLEDGE</p>
                    <h2>Your flashcard garden</h2>
                    <p className="panel-sub">
                        Little reviews today, stronger memories tomorrow.
                    </p>
                </div>
                <span className="flashcards-heading-icon">
          <Sparkles size={23} />
        </span>
            </div>

            <div className="flashcards-stats">
                <div className="panel flashcard-stat">
                    <BookOpen size={20} />
                    <strong>{cards.length}</strong>
                    <span>Total cards</span>
                </div>
                <div className="panel flashcard-stat">
                    <Clock size={20} />
                    <strong>{dueCards.length}</strong>
                    <span>Due today</span>
                </div>
                <div className="panel flashcard-stat">
                    <CheckCircle2 size={20} />
                    <strong>
                        {cards.filter(card => card.progress.repetitions > 0).length}
                    </strong>
                    <span>Reviewed before</span>
                </div>
            </div>

            <section className="panel flashcard-review">
                <div className="panel-head">
                    <div>
                        <p className="section-kicker">DAILY PRACTICE</p>
                        <h2>Time to remember</h2>
                    </div>
                    <span className="flashcard-count">
            {dueCards.length} to review
          </span>
                </div>

                {currentCard ? (
                    <>
                        <button
                            type="button"
                            className="flashcard"
                            onClick={() => setFlipped(value => !value)}
                        >
                            <span className="flashcard-course">{currentCard.course}</span>
                            <span className="flashcard-label">
                {flipped ? 'THE ANSWER' : 'YOUR QUESTION'}
              </span>
                            <span className="flashcard-content">
                {flipped ? currentCard.answer : currentCard.question}
              </span>
                            <span className="flashcard-flip-hint">
                <RotateCcw size={15} />
                Click to {flipped ? 'see question' : 'reveal answer'}
              </span>
                        </button>

                        {flipped && (
                            <div className="flashcard-ratings">
                                <p>How well did you remember?</p>
                                <div className="rating-buttons">
                                    <button type="button" onClick={() => reviewCard('again')}>
                                        Again
                                    </button>
                                    <button type="button" onClick={() => reviewCard('hard')}>
                                        Hard
                                    </button>
                                    <button type="button" onClick={() => reviewCard('good')}>
                                        Good
                                    </button>
                                    <button type="button" onClick={() => reviewCard('easy')}>
                                        Easy
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flashcard-empty">
                        <Sparkles size={30} />
                        <h3>Your review garden is clear!</h3>
                        <p>
                            {cards.length
                                ? 'You have no cards due today. Come back when it is time for your next review.'
                                : 'Create your first flashcard below to get started.'}
                        </p>
                    </div>
                )}
            </section>

            <section className="panel flashcard-create">
                <div className="panel-head">
                    <div>
                        <p className="section-kicker">PLANT SOMETHING NEW</p>
                        <h2>Create a flashcard</h2>
                    </div>
                    <Plus size={21} />
                </div>

                <form onSubmit={addCard}>
                    <div className="field">
                        <label htmlFor="flashcard-question">Question</label>
                        <textarea
                            id="flashcard-question"
                            value={question}
                            onChange={e => setQuestion(e.target.value)}
                            placeholder="What do you want to remember?"
                            required
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="flashcard-answer">Answer</label>
                        <textarea
                            id="flashcard-answer"
                            value={answer}
                            onChange={e => setAnswer(e.target.value)}
                            placeholder="Write the answer here..."
                            required
                        />
                    </div>

                    <div className="field">
                        <label htmlFor="flashcard-course">Course or subject</label>
                        <input
                            id="flashcard-course"
                            value={course}
                            onChange={e => setCourse(e.target.value)}
                            placeholder="e.g. Computer Science"
                        />
                    </div>

                    <button className="primary" type="submit">
                        <Plus size={17} />
                        Add flashcard
                    </button>
                </form>
            </section>

            <section className="panel flashcard-library">
                <div className="panel-head">
                    <div>
                        <p className="section-kicker">YOUR COLLECTION</p>
                        <h2>All flashcards</h2>
                    </div>
                    <Layers size={21} />
                </div>

                {cards.length === 0 ? (
                    <p className="panel-sub">Your collection is waiting for its first card.</p>
                ) : (
                    <div className="flashcard-list">
                        {cards.map(card => (
                            <article className="flashcard-list-item" key={card.id}>
                                <div>
                                    <strong>{card.question}</strong>
                                    <span>{card.course} · Next review: {card.nextReview}</span>
                                </div>
                                <button
                                    type="button"
                                    className="delete-task"
                                    aria-label="Delete flashcard"
                                    onClick={() => deleteCard(card.id)}
                                >
                                    <Trash2 size={17} />
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
