const Pokedex = () => {
  return (
    <div className="pokedex">
      <h1 className="title">Pokedex</h1>

      <div className="card-container">
        <div className="card">
          <img
            src="https://picsum.photos/200"
            alt="pokemon"
            className="pokemon-img"
          />
        </div>
      </div>
    </div>
  );
};

export default Pokedex;
