import Button from '../components/Button'

const Home = ({handleClick}) => {




  return (
    <div>
      <div className="min-h-screen w-full bg-cover bg-center relative flex flex-col items-center justify-center p-10">
        <div className=" flex flex-col items-center text-center text-amber-50 gap-15">
          <div className="text-5xl font-bold px-8 py-6 rounded-2xl bg-gray-800 shadow-2xl border border-amber-400">
            Welcome To My Game Zone
          </div>
          <div className="max-w text-xl px-6 py-4 bg-gray-800 shadow-2xl rounded-2xl border border-amber-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa,
            aliquid. Illo repellat, sequi minus nisi molestiae quidem. Praesentium
            est repellat doloribus, ut quis iure. Omnis officiis perferendis
            voluptate, quos ipsa quibusdam est similique autem. Natus, a
            reprehenderit. Nesciunt quam optio at voluptatem perspiciatis dolore
            voluptate, autem eveniet odio animi eum.
          </div>
          <Button
          onClick = {handleClick}
          />
          <div className="max-w text-lg italic px-6 py-3 shadow-2xl bg-gray-800 rounded-xl border border-amber-300">
            To experience the best feeling of happiness, just click on Enter
            and dive into the adventure...
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home