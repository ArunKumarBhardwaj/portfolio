import { ArrowRight, ArrowUpRight, CableCar, MapPin, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useRide } from './useRide';
import { smooth } from './landscape';

function GithubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const email = 'bhardwajarun38@gmail.com';
const stories = [
  {
    label: 'Your guide',
    title: <>Arun Kumar<br/><em>Bhardwaj.</em></>,
    description: 'I’m a software engineer from Uttarakhand. I build mobile and web applications.',
  },
  {
    label: 'Mobile development',
    title: <>One codebase,<br/><em>two platforms.</em></>,
    description: 'I use React Native and Expo to build mobile apps for iOS and Android.',
  },
  {
    label: 'Web & backend',
    title: <>From screen<br/><em>to server.</em></>,
    description: 'I build web apps with Next.js and use Node.js and PostgreSQL for the backend.',
  },
  {
    label: 'App delivery',
    title: <>From code<br/><em>to launch.</em></>,
    description: 'I use Expo EAS to build, test and release apps on the App Store and Google Play.',
  },
];

export function Portfolio() {
  const ride=useRide();
  const {progress,playing,sound,toggle,seek}=ride;
  const action=playing ? 'Pause ride' : progress===1 ? 'Replay ride' : progress ? 'Resume ride' : 'Start the ride';
  function caption(start:number,end:number) {
    const enter=smooth(start,start+.062,progress);
    const exit=smooth(end,end+.062,progress);
    const opacity=enter-exit;
    return {
      inert:opacity<.5,
      style:{opacity,translate:ride.reduced ? 'none' : `0 ${(enter+exit-1)*40}px`},
    };
  }
  return <main {...ride.gestures} className={progress>.804 ? 'night' : ''}>
    <div className="scene" aria-hidden="true">
      <canvas ref={ride.sky}/>
      <canvas ref={ride.cabin} className="model"/>
      {ride.fallback && <div className="still" style={{...ride.location,backgroundPosition:ride.fallbackPosition}}/>}
    </div>
    <button className="cabin" style={ride.location} aria-label={action} title="Drag to explore or click to play and pause" onClick={event=>event.detail ? ride.tap() : toggle()}/>
    <header>
      <button className="brand" onClick={()=>seek(0)} aria-label="Return to Basecamp">
        <svg viewBox="0 0 70 44" aria-hidden="true"><circle cx="47" cy="12" r="11" fill="#ff5626"/><path fill="currentColor" d="M0 41 26 3l26 38H39L26 22 13 41zm40-26 6-9 24 35H57z"/></svg>
        <span>Arun’s<br/>Ropeway</span>
      </button>
      <div className="tools">
        <button className="round" aria-label="Ride sounds" title={sound ? 'Mute ride sounds' : 'Play ride sounds'} aria-pressed={!!sound} onClick={()=>ride.enableSound(!sound)}>{sound ? <Volume2/> : <VolumeX/>}</button>
        <a className="resume" href="/ARUN_RESUME.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight/></a>
      </div>
    </header>
    <section className="welcome" {...caption(-.1,.082)}>
      <div className="location"><MapPin/> Uttarakhand, India</div>
      <h1>Ride to the<br/><em>summit<span>.</span></em></h1>
      <p>A 40-second tour of my work.</p>
      <button className="board" onClick={toggle}>{action} {playing ? <Pause/> : <ArrowRight/>}</button>
    </section>
    {stories.map((story,index)=><section className="story" key={story.label} {...caption(.14+index*.18,.26+index*.18)}>
      <div className="location">{story.label}</div>
      <h2>{story.title}</h2>
      <p>{story.description}</p>
    </section>)}
    <section className="story contact" {...caption(.87,1.1)}>
      <div className="location">At the summit</div>
      <h2>What are you<br/><em>building<span>?</span></em></h2>
      <a className="email" href={`mailto:${email}`}>{email} <ArrowUpRight/></a>
      <div className="profiles">
        <a href="https://github.com/ArunKumarBhardwaj"><GithubIcon className="github"/>GitHub</a>
        <a href="https://www.linkedin.com/in/arun-bhardwaj-b1828b210">LinkedIn <ArrowUpRight/></a>
        <a href="tel:+918859099380">Call <ArrowUpRight/></a>
      </div>
    </section>
    <footer>
      <button className="round" aria-label={action} title={action} onClick={toggle}>{playing ? <Pause/> : progress===1 ? <RotateCcw/> : <Play/>}</button>
      <div className="trail">
        <button onClick={()=>seek(0)}>Basecamp</button>
        <div className="rail">
          <div style={{width:`${progress*100}%`}}><CableCar/></div>
          <input type="range" min="0" max="1000" step="1" value={Math.round(progress*1000)} aria-label="Ride progress" aria-valuetext={`${Math.round(progress*100)}% to summit`} onChange={event=>seek(event.currentTarget.valueAsNumber/1000)}/>
        </div>
        <button onClick={()=>seek(1)}>Summit</button>
      </div>
      <a href={`mailto:${email}`}>Contact <ArrowUpRight/></a>
    </footer>
  </main>;
}
