import { useMutation, useQuery } from "@apollo/client/react";
import { All_AUTHORS, UPDATE_AUTHOR } from "../queries";
import { useState } from "react";

const Authors = ({ show, token }) => {
  const { data, loading } = useQuery(All_AUTHORS);
  const [name, setName] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [updateAuthor] = useMutation(UPDATE_AUTHOR);

  function handleSubmit(e) {
    e.preventDefault();
    updateAuthor({ variables: { name, birthYear: Number(birthYear) } });
    setName("");
    setBirthYear("");
  }

  if (!show) {
    return null;
  }
  if (loading) return <p>Loading...</p>;
  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {data?.allAuthors.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {token && (
        <div>
          <h3>Set birthYear</h3>
          <form onSubmit={handleSubmit}>
            <div>
              <label>
                name
                <select
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                >
                  <option value="" disabled>
                    Select an author
                  </option>
                  {data?.allAuthors.map((a) => (
                    <option key={a.id} value={a.name}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div>
              <label>
                born
                <input
                  type="number"
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                />
              </label>
            </div>
            <button type="submit">update author</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Authors;
