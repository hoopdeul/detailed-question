import { useSearchParams } from 'react-router';
import QuestionList from '../QuestionList/QuestionList';
import Sidebar from '../Sidebar/Sidebar';
import styles from './styles.module.css';
import { parseFilters, parsePage, serializeFilters } from '../../helpers/urlFilters';
import { useCallback } from 'react';

const Main = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filters = parseFilters(searchParams);
    const page = parsePage(searchParams);

    const updateFilter = useCallback((key, updater) => {
        const prevFilters = parseFilters(searchParams);
        const prevValue = prevFilters[key];

        const nextValue =
        typeof updater === 'function' ? updater(prevValue) : updater;

        const nextFilters = { ...prevFilters, [key]: nextValue };

        setSearchParams(serializeFilters(nextFilters), { replace: false });
    }, [searchParams, setSearchParams]);

    const setPage = useCallback((nextPage) => {
        const nextParams = serializeFilters(parseFilters(searchParams));

        if (nextPage > 1) {
            nextParams.page = String(nextPage);
        }

        setSearchParams(nextParams, { replace: false });
    }, [searchParams, setSearchParams]);
    
    return (
        <div className={styles.main}>
            <QuestionList filters={filters}
            page={page}
            setPage={setPage}/>

            <Sidebar filters={filters}
            updateFilter={updateFilter}/>
        </div>
    )
}

export default Main;