const frame = { width: "100%", border: 0, borderRadius: 12, display: "block" };

export default function MusicSection() {
  return (
    <section className="music-section" style={{ maxWidth: 900, margin: "0 auto", padding: "40px 16px", display: "grid", gap: 32 }}>
      <iframe
        id="media"
        title="Alex Plays on YouTube"
        style={{ ...frame, aspectRatio: "16 / 9" }}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        src="https://www.youtube.com/embed/rX0Vu-eVEvc"
      />
      <iframe
        id="music"
        title="Alex Plays album on Spotify"
        height="352"
        style={frame}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        src="https://open.spotify.com/embed/album/5kLIlHk2EKBbMQt68Tx9vU?utm_source=generator"
      />
      <iframe
        title="Alex Plays on SoundCloud"
        height="352"
        style={frame}
        allow="autoplay"
        src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/users/3525754&auto_play=false&show_comments=true&visual=false"
      />
      <iframe
        title="Alex Plays third album on Spotify"
        height="352"
        style={frame}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        src="https://open.spotify.com/embed/album/23XwTcGFIKMV1nr2O3bChG?utm_source=generator"
      />
      <iframe
        title="Alex Plays second album on Spotify"
        height="352"
        style={frame}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        src="https://open.spotify.com/embed/album/6qr6z7E1oXyRRgYf5v9Zz3?utm_source=generator"
      />
    </section>
  );
}
