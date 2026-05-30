function ListaDisciplinas() {
  const disciplinas = [
    'Programação Web',
    'Banco de Dados',
    'Engenharia de Software',
    'Desenvolvimento Mobile',
  ];

  return (
    <div className="lista-disciplinas">
      <h2>Disciplinas do Semestre</h2>
      <ul>
        {disciplinas.map((disciplina) => (
          <li key={disciplina}>{disciplina}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaDisciplinas;
