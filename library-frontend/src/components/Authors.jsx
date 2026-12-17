import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const All_AUTHORS = gql`
  query {
    allAuthors {
      id
      name
      born
      bookCount
    }
  }
`;

const Authors = ({ show }) => {
  const { data, loading } = useQuery(All_AUTHORS);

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
    </div>
  );
};

export default Authors;
