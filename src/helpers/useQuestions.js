import { useEffect, useState } from "react";
import { getQuestions } from "../api/apiQuestions";
import { buildQuestionParams } from "../helpers/buildQuestionParams";
import { getTotalPages, getNextPage, getPrevPage, clampPage } from "../helpers/pagination";

export const PAGE_SIZE = 10;

export const useQuestions = (filters, debounceSearch) => {
  const [questions, setQuestions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const { spec, skills, complexity, rate } = filters;

  const filtersKey = JSON.stringify([spec, skills, complexity, rate, debounceSearch]);

  const [prevFiltersKey, setPrevFiltersKey] = useState(null);

  if (filtersKey !== prevFiltersKey) {
    setPrevFiltersKey(filtersKey);
    setCurrentPage(1);
  }

  useEffect(() => {
    let isActual = true;
    let needsRefetch = false;

    const fetchQuestions = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getQuestions(
          currentPage,
          PAGE_SIZE,
          buildQuestionParams({ spec, skills, complexity, rate }, debounceSearch)
        );

        if (!isActual) return;

        const newTotalPages = getTotalPages(data.total, PAGE_SIZE);

        setTotalPages(newTotalPages);

        const correctedPage = clampPage(currentPage, newTotalPages);

        if (correctedPage !== currentPage) {
          needsRefetch = true;
          setCurrentPage(correctedPage);
          return;
        }

        setQuestions(data.data);
      } catch (error) {
        if (isActual) {
          console.error("Ошибка загрузки вопросов:", error);
          setError(error);
          setQuestions([]);
        }
      } finally {
        if (isActual && !needsRefetch) {
          setIsLoading(false);
        }
      }
    };

    fetchQuestions();

    return () => {
      isActual = false;
    };
  }, [currentPage, spec, skills, complexity, rate, debounceSearch, retryCount]);

  const retry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const goToNextPage = () => setCurrentPage((prev) => getNextPage(prev, totalPages));

  const goToPrevPage = () => setCurrentPage((prev) => getPrevPage(prev));

  const goToPage = (page) => setCurrentPage(clampPage(page, totalPages));

  return {
    questions,
    isLoading,
    error,
    retry,
    currentPage,
    totalPages,
    goToNextPage,
    goToPrevPage,
    goToPage
  };
};
