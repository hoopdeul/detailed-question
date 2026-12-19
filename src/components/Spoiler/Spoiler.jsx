
import styles from './styles.module.css';
import DOMPurify from 'dompurify';
import { Link } from 'react-router';

const Spoiler = ({ isOpen, question }) => {

    const cleanAnswer = DOMPurify.sanitize(
        question.shortAnswer || '',
        {
            ALLOWED_TAGS: [
                'p',
                'br',
                'b',
                'strong',
                'i',
                'em',
                'u',
                'span',
                'ul',
                'ol',
                'li',
                'pre',
                'code',
                'a',
                'blockquote',
                'h1',
                'h2',
                'h3',
                'h4',
                'hr',
                'sub',
                'sup'
            ],
            ALLOWED_ATTR: [
                'href',
                'title'
            ],
            ALLOW_DATA_ATTR: false
        }
    );

    return (
        <div className={`${styles.answerContent} ${isOpen ? styles.answerOpen : ''}`}>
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

            <div className={styles.answerText}
                dangerouslySetInnerHTML={{
                    __html: cleanAnswer
                }}
            />
            <Link
                to={`/questions/${question.id}`}
                state={{question}}
                className={styles.detailsLink}
                onClick={(e) => e.stopPropagation()}
            >
                Подробнее →
            </Link>
    </div>
    );
};

export default Spoiler;
