
import { useEffect, useState } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router';
import DOMPurify from 'dompurify';
import { getQuestionById } from '../../api/apiQuestions';
import Skeleton from '../../components/Skeleton/Skeleton';
import styles from './styles.module.css';
import image101 from '../../images/image101.png'

const sanitize = (html) =>
    DOMPurify.sanitize(html || '', {
        ALLOWED_TAGS: [
            'p', 'br', 'b', 'strong', 'i', 'em', 'u',
            'span', 'ul', 'ol', 'li', 'pre', 'code',
            'a', 'blockquote', 'h1', 'h2', 'h3', 'h4',
            'hr', 'sub', 'sup',
        ],
        ALLOWED_ATTR: ['href', 'title'],
        ALLOW_DATA_ATTR: false,
    });

const QuestionPage = () => {
    const { id } = useParams();
    const location = useLocation();

    const [question, setQuestion] = useState(
        location.state?.question ?? null
    );
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [retryCount, setRetryCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        let isActual = true;

        const load = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const data = await getQuestionById(id);
                if (isActual) setQuestion(data);
            } catch (err) {
                if (isActual) setError(err);
            } finally {
                if (isActual) setIsLoading(false);
            }
        };

        load();

        return () => {
            isActual = false;
        };
    }, [id, retryCount]);

    if (!question && isLoading) {
        return <Skeleton type="question" />;
    }

    if (error && !question) {
        return (
            <div className={styles.notFound}>
                <p>Не удалось загрузить вопрос.</p>

                <button
                    type="button"
                    onClick={() => setRetryCount(n => n + 1)}
                >
                    Повторить
                </button>

                <Link to="/questions">
                    ← Вернуться к списку
                </Link>
            </div>
        );
    }

    if (!question) return null;

    return (
        <div className={styles.question}>

            <button onClick={() => navigate(-1)} className={styles.back}>
                ← Назад к вопросам
            </button>

            <div className={styles.questionss}>

                {/* ОСНОВНАЯ ЧАСТЬ */}
                <div className={styles.main}>

                    <div className={styles.titleContainer}>

                        <img className={styles.image} src={image101} alt='image'/>

                        <div className={styles.titleCon}>
                            <p className={styles.title}>
                                {question.title}
                            </p>

                            {question.description && (
                                <div
                                    className={styles.description}
                                    dangerouslySetInnerHTML={{
                                        __html: sanitize(question.description)
                                    }}
                                />
                            )}
                        </div>

                    </div>

                    {/* КОРОТКИЙ ОТВЕТ */}
                    {question.shortAnswer && (
                        <div className={styles.shortAnswerContainer}>

                            <p className={styles.title}>Короткий ответ</p>

                            <div
                                className={styles.answerContent}
                                dangerouslySetInnerHTML={{
                                    __html: sanitize(question.shortAnswer)
                                }}
                            />

                        </div>
                    )}

                    {/* РАЗВЁРНУТЫЙ ОТВЕТ */}
                    {question.longAnswer && (
                        <section className={styles.shortAnswerContainer}>

                            <p className={styles.title}>Развёрнутый ответ</p>

                            <div
                                className={styles.answerContent}
                                dangerouslySetInnerHTML={{
                                    __html: sanitize(question.longAnswer)
                                }}
                            />

                        </section>
                    )}

                </div>

                {/* БОКОВАЯ ПАНЕЛЬ */}
                <aside className={styles.sidebar}>

                    <div className={styles.rateCont}>
                        <p className={styles.detailsText}>Уровень</p>
                        <div className={styles.details}>
                            <p>
                                <span>Рейтинг:</span>
                                <span className={styles.number}>
                                    {question.rate}
                                </span>
                            </p>

                            <p>
                                <span>Сложность:</span>
                                <span className={styles.number}>
                                    {question.complexity}
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className={styles.rateCont}>
                    
                        <p className={styles.detailsText}>Навыки</p>

                        {Array.isArray(question.questionSkills) &&
                            question.questionSkills.length > 0 && (

                            <div className={styles.keywords}>

                                {question.questionSkills.map((k, index) => (
                                    <p
                                        key={index}
                                        className={styles.button}
                                    >
                                        {k.title}
                                    </p>
                                ))}

                            </div>
                        )}

                    </div>

                    <div className={styles.rateCont}>
                    
                        <p className={styles.detailsText}>Ключевые слова</p>

                        {Array.isArray(question.keywords) &&
                            question.keywords.length > 0 && (

                            <div className={styles.keywords}>

                                {question.keywords.map((k, index) => (
                                    <p
                                        key={index}
                                        className={styles.keyword}
                                    >
                                        #{k}
                                    </p>
                                ))}

                            </div>
                        )}

                    </div>

                </aside>

            </div>

        </div>
    );
};

export { QuestionPage };
