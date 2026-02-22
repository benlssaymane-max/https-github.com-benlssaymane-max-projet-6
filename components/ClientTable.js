export default function ClientTable({ clients }) {
  return (
    <div className="glass panel">
      <h3 style={{ marginTop: 0 }}>Liste des clients</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Objectif</th>
              <th>Programme</th>
              <th>Progression</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>{client.id}</td>
                <td>{client.name}</td>
                <td>{client.goal}</td>
                <td>{client.plan}</td>
                <td>{client.progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
