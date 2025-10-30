import Card from "./Card";

const Trending = ({ title, data }) => {
  return (
    <div>
      <h1 className="font-bold text-xl mb-5">{title}</h1>

      <div className="flex items-center gap-6 overflow-x-scroll hidescroll">
        {data.map((show) => (
          <Card key={show.id} data={show} />
        ))}
      </div>
    </div>
  );
};

export default Trending;