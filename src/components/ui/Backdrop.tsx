/** Fixed ambient background: glow, twinkling stars and two shooting stars. Hidden in the light theme. */
export default function Backdrop() {
  return (
    <div aria-hidden className="stars pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute left-1/2 top-[-180px] h-[700px] w-[1100px] -translate-x-1/2"
        style={{ background: "radial-gradient(closest-side, rgb(var(--glow) / .4), transparent)" }}
      />
      <div
        className="absolute right-[-200px] top-[240px] h-[620px] w-[620px]"
        style={{ background: "radial-gradient(closest-side, rgb(34 211 238 / .16), transparent)" }}
      />
      <div
        className="twinkle absolute left-0 top-0 h-0.5 w-0.5 rounded-full"
        style={{
          boxShadow:
            "6vw 110px #fff,14vw 380px #c4b5fd,22vw 60px #fff,31vw 240px #8be9fd,38vw 520px #fff,47vw 90px #c4b5fd,55vw 410px #fff,63vw 150px #8be9fd,71vw 600px #fff,79vw 70px #c4b5fd,86vw 330px #fff,93vw 180px #8be9fd,9vw 700px #fff,27vw 820px #c4b5fd,44vw 650px #fff,61vw 760px #8be9fd,83vw 640px #fff,96vw 540px #c4b5fd",
        }}
      />
      <div
        className="twinkle absolute left-0 top-0 h-[3px] w-[3px] rounded-full"
        style={{
          animationDelay: "-2s",
          boxShadow: "11vw 250px #fff,34vw 140px #c4b5fd,52vw 300px #fff,67vw 40px #8be9fd,89vw 470px #fff,24vw 640px #c4b5fd,58vw 560px #fff,75vw 520px #8be9fd",
        }}
      />
      <div className="shoot absolute left-[12vw] top-[60px] h-0.5 w-[110px] rounded bg-gradient-to-r from-transparent to-white" />
      <div className="shoot absolute left-[46vw] top-5 h-0.5 w-20 rounded bg-gradient-to-r from-transparent to-[#8be9fd]" style={{ animationDelay: "-3.6s" }} />
    </div>
  );
}
