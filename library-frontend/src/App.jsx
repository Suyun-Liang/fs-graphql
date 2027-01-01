import { useCallback, useEffect, useState } from "react";
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import Login from "./components/Login";
import {
  useApolloClient,
  useQuery,
  useSubscription,
} from "@apollo/client/react";
import Recommend from "./components/Recommend";
import { BOOK_ADDED, GET_CURRENT_USER } from "./queries";

const App = () => {
  const [page, setPage] = useState("authors");
  const [token, setToken] = useState(
    localStorage.getItem("library-user-token"),
  );
  const {
    data: userData,
    loading: userLoading,
    error: userError,
  } = useQuery(GET_CURRENT_USER, { skip: !token, fetchPolicy: "network-only" });
  const client = useApolloClient();

  const onLogout = useCallback(() => {
    setToken(null);
    localStorage.removeItem("library-user-token");
    client.resetStore();
    setPage("login");
  }, [client]);

  useEffect(() => {
    console.log({
      hasToken: Boolean(token),
      userLoading,
      userError,
      userData,
    });

    if (token && !userLoading && !userError && userData?.me === null) {
      console.log("log out trigged...");
      onLogout();
      window.alert("please log in again");
    }
  }, [token, userLoading, userError, userData?.me, onLogout]);

  useSubscription(BOOK_ADDED, {
    onData: ({ client, data }) => {
      console.log({ "Book Added": data?.data?.bookAdded });
      client.cache.evict({ id: "ROOT_QUERY", fieldName: "allBooks" });
    },
  });

  return (
    <div>
      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button onClick={() => setPage("books")}>books</button>
        {!token && <button onClick={() => setPage("login")}>login</button>}
        {token && (
          <>
            <button onClick={() => setPage("add")}>add book</button>
            <button onClick={() => setPage("recommend")}>recommend</button>
            <button onClick={onLogout}>logout</button>
          </>
        )}
      </div>

      <Authors show={page === "authors"} token={token} />
      <Books show={page === "books"} />
      <NewBook show={page === "add"} />
      <Recommend show={page === "recommend"} user={userData?.me} />
      <Login
        show={page === "login"}
        setToken={setToken}
        onLoginSuccess={() => setPage("authors")}
      />
    </div>
  );
};

export default App;
