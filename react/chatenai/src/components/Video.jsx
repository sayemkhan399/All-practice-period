export default function Video() {
  return (
    <div>
      <div className="hero w-full bg-slate-300 ">
        <div className="hero-content text-center">
          <div className="w-screen h-96 bg-white flex justify-center items-center">
          <iframe  className=" w-4/5 h-4/5"src="https://www.youtube.com/embed/ThRYF96HIzA?si=PKJvxZwjVi1bEqIS" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
