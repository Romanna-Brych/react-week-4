import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import SearchForm from "../SearchForm/SearchForm.tsx";
import { fetchArticles } from "../../services/articleService.ts";
import ArticleList from "../ArticleList/ArticleList.tsx";
import ReactPaginate from "react-paginate";
import css from "./App.module.css";

// import { fetchPerson } from "../../services/characterServise.ts";
// import FormCharacter from "../FormCharacter/FormCharacter.tsx";

// function App() {
//   const [characterId, setCharacterId] = useState("");

//   const { data, error, isLoading, isError } = useQuery({
//     queryKey: ["person", characterId],
//     queryFn: () => fetchPerson(characterId),
//     enabled: characterId !== "",
//   });

//   const onSearch = (id: string) => {
//     setCharacterId(id);
//   };

//   return (
//     <>
//       <FormCharacter onSearch={onSearch} />
//       {isLoading && <p>Loading...</p>}
//       {isError && <p>Oops...{error.message}</p>}
//       {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
//     </>
//   );
// }

function App() {
  const [topic, setTopic] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["articles", topic, currentPage],
    queryFn: () => fetchArticles(topic, currentPage),
    enabled: topic !== "",
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.nbPages ?? 0;

  const handleSearch = async (newTopic: string) => {
    setTopic(newTopic);
    setCurrentPage(1);
  };
  return (
    <>
      <SearchForm onSubmit={handleSearch} />
      <p>
        Current page {currentPage} | Total pages {totalPages}
      </p>
      <button
        onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        Previous
      </button>
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>
      {isSuccess && totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
          forcePage={currentPage - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {isLoading && <p>Loading data...</p>}
      {isError && <p>Oops... something went wrong...</p>}
      {data && data.hits.length > 0 && <ArticleList items={data.hits} />}
    </>
  );
}

export default App;
