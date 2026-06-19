const Projects = () => {
  return (
    <section>
      <h2 className="section-title">🚀 Проекты</h2>
      <div
        id="projectsContainer"
        className="projects-grid"
      ></div>
      <div>
        <button
          id="loadMoreBtn"
          className="load-more-btn"
        >
          Загрузить ещё проекты
        </button>
      </div>
    </section>
  );
};

export default Projects;
