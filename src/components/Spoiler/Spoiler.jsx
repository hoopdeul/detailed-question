
import styles from './styles.module.css';
import DOMPurify from 'dompurify';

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

            <div
                dangerouslySetInnerHTML={{
                    __html: cleanAnswer
                }}
            />
        </div>
    );
};

export default Spoiler;
