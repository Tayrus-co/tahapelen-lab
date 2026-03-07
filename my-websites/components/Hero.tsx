import Spline from "@splinetool/react-spline/next";

export default function Home() {
  return (
    <>
      <div className="absolute top-1/2 left-[20%] transform -translate-x-1/2 -translate-y-1/2 text-center">
        <h1 className="text-6xl font-bold">
          <span className="text-cyan-500">TAYRUS.CO</span>
          <br />
          Landing Page
        </h1>
      </div>
      <main className="mr-[-150px] mt-[10px] lg:mr-[-700px] lg:mt-[-230px]">
        <Spline scene="https://prod.spline.design/9qKdfTHHSPoxoMs9/scene.splinecode" />
      </main>
    </>
  );
}
