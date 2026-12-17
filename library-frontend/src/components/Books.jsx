import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const All_BOOKS = gql`
  query {
    allBooks {
      title
      author
      published
      id
    }
  }
`;
const Books = (props) => {
  const { data, loading } = useQuery(All_BOOKS);
  console.log(data);

  if (!props.show) {
    return null;
  }
  if (loading) return <p>Loading...</p>;
  return (
    <div>
      <h2>books</h2>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {data?.allBooks.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Books;
