import MusicSection from "../components/MusicSection";
import CoverPhoto from "../components/CoverPhoto";
import React from "react";
import Head from "next/head";

import Header from "../components/header";
import PrimaryPinkButton from "../components/primary-pink-button";
import OutlineGrayButton from "../components/outline-gray-button";
import OutlineBlackButton from "../components/outline-black-button";
import ListItem from "../components/list-item";
import Footer from "../components/footer";

const Home = () => {
  return (
    <>
      <div className="container">
        <Head>
          <title>Alex Plays | Composer, Producer &amp; Performer</title>
          <meta name="description" content="Alex Plays is a composer, producer and performer blending EDM, rock, jazz, world and orchestral music. Listen on Spotify, SoundCloud and YouTube." />
          <link rel="canonical" href="https://alexplays.com/" />
          <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://alexplays.com/" />
          <meta property="og:title" content="Alex Plays | Composer, Producer &amp; Performer" />
          <meta property="og:description" content="Alex Plays is a composer, producer and performer blending EDM, rock, jazz, world and orchestral music. Listen on Spotify, SoundCloud and YouTube." />
          <meta property="og:image" content="https://alexplays.com/og-image.jpg" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "Person", "name": "Alex Plays", "url": "https://alexplays.com/", "image": "https://alexplays.com/og-image.jpg", "description": "Alex Plays is a composer, producer and performer blending EDM, rock, jazz, world and orchestral music. Listen on Spotify, SoundCloud and YouTube.", "jobTitle": ["Composer", "Music Producer", "Performer"], "sameAs": ["https://open.spotify.com/artist/3bbvoH6UFHGGbKyhleKNCG", "https://music.apple.com/us/artist/alex-plays/290098984", "https://soundcloud.com/alexplays", "https://www.instagram.com/alexplaysmusic/", "https://x.com/alexplaysmusic"]}) }}
          />
        </Head>
        <Header></Header>
        <div className="hero">
          <div className="container01">
            <div
              className="card mobile-first-div"
              style={{
                height: "auto;",
              }}
            >
              <h1 className="text headingOne">Alex Plays</h1>
              <h1 className="text01 headingOne">Music For You</h1>
              <span className="text02 lead"></span>
              <div className="container02">
                <div
                  style={{
                    textAlign: "center",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <div className="container03">
                    <PrimaryPinkButton button="contact us"></PrimaryPinkButton>
                  </div>
                  <a href="#bio" className="link">
                    <OutlineGrayButton
                      button="read more"
                      className="component02"
                    ></OutlineGrayButton>
                  </a>
                </div>
              </div>

              <div
                className="container04 flex-wrap-mobile"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "111%;",
                }}
              >
                <img
                  alt="image"
                  style={{
                    height: 200,
                    width: "auto",
                  }}
                  src="/playground_assets/newLogo.png"
                  loading="eager"
                  className="image"
                />
                <img
                  alt="image"
                  src="/playground_assets/pngwing.com-1200w.png"
                  loading="eager"
                  className="image"
                  style={{
                    height: 106,
                    margin: "1px 0",
                  }}
                />
                <br />

                <img
                  alt="image"
                  src="/playground_assets/pngfind.com-grammy-png-1944768-1200w.png"
                  loading="eager"
                  className="image"
                  style={{
                    height: 62,
                    width: "auto",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="cover">
          <CoverPhoto />
        </div>
        <div style={{ width: "100%" }} >
          <MusicSection />
        </div>
        <section className="container07">
          <div className="container09">
            <div id="bio" className="container11  ">

              <div className="container12 journey">
                <h3 className="headingTwo">
                  <span className="text08">The Journey</span>
                </h3>
                <p className="text08">
                  <br />
                  <span className="text10">
                  Some people follow a map. Alex follows a sound. As a Producer, Artist and Songwriter, he has travelled the world with many global artists from all walks of life, listening for the music that lives in each place.
                  <br />
                  <br />
                  Every journey opens a new door: a rhythm heard in passing, a voice that lingers, an instrument with a story to tell. He explores with open ears and a curious heart, gathering colours and textures and weaving them into something new.
                  <br />
                  <br />
                  The magic is in the meeting. When different cultures, players and traditions share one song, distances disappear and something larger begins to breathe.
                  <br />
                  <br />
                  Music is at the center of what can positively change the world. Alex Plays Music that sets you free. He plays music for you. And the next horizon is already calling.
                  </span>
                </p>
              </div>

              <div id="about" className="container12">
                <h3 className="headingTwo">
                  <span className="text08"> Who is Alex Plays?</span>
                </h3>
                <p className="text08">
                  <br></br>
                  <span className="text10">
                    Alex Plays is a composer, producer and performer who treats sound as a place you can step into. Inspired by a deep love of many musical styles, he has created a global sound that moves freely between them.
                    <br />
                    <br />
                    His palette is wide: the pulse of EDM and House, the drive of Rock and Pop, the conversation of Jazz, the open skies of New Age and World Music, and the sweep of the orchestra. From a single melody to a full symphonic score, from the studio to the screen and the stage, he shapes each piece with a composer’s imagination and an engineer’s ear.
                    <br />
                    <br />
                    That journey has brought him into collaboration with Universal Music, Cirque du Soleil, Franco Dragone, A.R. Rahman and Joe Cocker. His work with the legendary Japanese artist Kitaro earned a Grammy nomination. On stage, he has performed alongside acclaimed artists, including the Grammy-winning Pacific Mambo Orchestra.
                    <br />
                    <br />
                    His compositions and productions have travelled through radio, television and international catalogues and labels, including Universal Music, EMI, Warner Chappell and Domo Records.
                    <br />
                    <br />
                    Whatever the style, the aim is the same: music that stirs something, stays with you and sets you free. This is music for you.
                  </span>
                </p>
              </div>
              <img
                src="/playground_assets/studio-ssl.jpg"
                alt="Alex Plays at a Solid State Logic mixing console"
                className="studio-photo"
                loading="lazy"
              />
              <footer className="site-footer">
                <h2 className="headingOne">Find Your Music</h2>
                <p>Alex Plays. Music for you.</p>
                <div className="social">
                  <a href="https://open.spotify.com/artist/3bbvoH6UFHGGbKyhleKNCG" target="_blank" rel="noreferrer noopener" aria-label="Alex Plays on Spotify">
                    <img src="/playground_assets/287645_spotify_icon-1200w.png" alt="" />
                  </a>
                  <a href="https://music.apple.com/us/artist/alex-plays/290098984" target="_blank" rel="noreferrer noopener" aria-label="Alex Plays on Apple Music">
                    <img src="/playground_assets/logo-apple.svg" alt="" />
                  </a>
                  <a href="https://www.instagram.com/alexplaysmusic/" target="_blank" rel="noreferrer noopener" aria-label="Alex Plays on Instagram">
                    <img src="/playground_assets/pngegg-2-1200w.png" alt="" />
                  </a>
                  <a href="https://soundcloud.com/alexplays" target="_blank" rel="noreferrer noopener" aria-label="Alex Plays on SoundCloud">
                    <img src="/icons/soundcloud.svg" alt="" />
                  </a>
                  <a href="https://x.com/alexplaysmusic" target="_blank" rel="noreferrer noopener" aria-label="Alex Plays on X">
                    <img src="/icons/x.svg" alt="" />
                  </a>
                </div>
              </footer>
              {/* <Footer></Footer> */}
            </div>
          </div>
        </section>
        <style jsx>
          {`
            .container {
              width: 100%;
              height: auto;
              display: flex;
              min-height: 100vh;
              align-items: center;
              flex-direction: column;
            }
            .hero {
              width: 100%;
              display: flex;
              max-width: 1320px;
              padding-left: var(--dl-space-space-unitandahalfunit);
              padding-right: var(--dl-space-space-unitandahalfunit);
              justify-content: center;
            }
            .container01 {
              width: 100%;
              display: flex;
              position: relative;
              max-width: 1320px;
              min-height: 85vh;
              align-items: flex-start;
              flex-direction: column;
              justify-content: center;
            }
            .card {
              width: 504px;
              height: 396px;
              display: flex;
              padding: var(--dl-space-space-tripleunit);
              z-index: 1;
              box-shadow: 0 8px 26px -4px hsla(0, 0%, 8%, 0.15),
                0 8px 9px -5px hsla(0, 0%, 8%, 0.06) !important;
              margin-top: var(--dl-space-space-tripleunit);
              align-items: flex-start;
              border-radius: var(--dl-radius-radius-radius1);
              flex-direction: column;
              backdrop-filter: saturate(200%) blur(30px);
              background-color: hsla(0, 0%, 100%, 0.8);
            }
            .text {
              text-align: center;
              background-image: linear-gradient(310deg, #7928ca, #ff0080);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            .text01 {
              color: var(--dl-color-secondary-700);
              text-align: center;
              margin-bottom: var(--dl-space-space-unitandahalfunit);
            }
            .text02 {
              color: var(--dl-color-secondary-600);
              margin-right: var(--dl-space-space-tripleunit);
              margin-bottom: var(--dl-space-space-unit);
              padding-right: var(--dl-space-space-tripleunit);
            }
            .container02 {
              flex: 0 0 auto;
              width: auto;
              height: auto;
              // display: flex;
              align-items: flex-start;
              justify-content: flex-start;
            }
            .container03 {
              flex: 0 0 auto;
              width: auto;
              height: auto;
              display: flex;
              align-items: flex-start;
              justify-content: flex-start;
            }
            .link {
              display: contents;
            }
            .component02 {
              text-decoration: none;
            }
            .container04 {
              display: flex;
              margin-top: var(--dl-space-space-unitandahalfunit);
              align-items: flex-start;
              margin-bottom: var(--dl-space-space-unit);
              flex-direction: row;
            }
            .container05 {
              border: 2px dashed rgba(120, 120, 120, 0.4);
              display: flex;
              align-items: flex-start;
              margin-right: var(--dl-space-space-unit);
              flex-direction: row;
            }
            .container06 {
              flex: 0 0 auto;
              width: 449px;
              height: 72px;
              display: flex;
              position: relative;
              flex-wrap: wrap;
              margin-top: var(--dl-space-space-halfunit);
              align-items: flex-start;
              flex-direction: row;
              justify-content: center;
            }
            .image {
              width: 131px;
              height: 53px;
              object-fit: contain;
              max-width: 100%;
            }
            .image01 {
              width: 93px;
              height: 65px;
              align-self: flex-start;
              object-fit: cover;
              padding-left: 33px;
            }
            .image02 {
              width: 176px;
              object-fit: cover;
              padding-left: 33px;
            }
            .image03 {
              top: 0px;
              left: auto;
              right: 0px;
              width: 50%;
              bottom: 0px;
              height: 80vh;
              position: absolute;
              object-fit: cover;
              object-position: right;
              border-bottom-left-radius: 10rem;
            }
            .container07 {
              width: 100%;
              height: auto;
              display: flex;
              max-width: 1320px;
              align-items: center;
              padding-top: var(--dl-space-space-sixunits);
              padding-left: var(--dl-space-space-tripleunit);
              padding-right: var(--dl-space-space-tripleunit);
              flex-direction: column;
              padding-bottom: var(--dl-space-space-sixunits);
            }
            .container08 {
              display: flex;
              align-items: center;
              margin-left: auto;
              margin-right: auto;
              flex-direction: column;
            }
            .text03 {
              margin-bottom: var(--dl-space-space-halfunit);
              background-image: linear-gradient(310deg, #7928ca, #ff0080);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            .text04 {
              max-width: 600px;
              text-align: center;
              margin-bottom: var(--dl-space-space-halfunit);
            }
            .text05 {
              color: rgb(103, 116, 142);
              display: inline;
              font-weight: 400;
              white-space: normal;
              background-color: rgb(255, 255, 255);
            }
            .container09 {
              flex: 0 0 auto;
              width: 100%;
              // display: flex;
              flex-wrap: wrap;
              margin-top: 0;
              // align-items: flex-start;
              margin-left: var(--dl-space-space-unitandahalfunit);
              margin-right: var(--dl-space-space-unitandahalfunit);
              // flex-direction: row;
            }
            .container10 {
              flex: 0 0 auto;
              margin: 0 auto;
              width: 532px;
              height: 1118px;
              display: flex;
              position: relative;
              align-items: flex-start;
              flex-direction: column;
            }
            .image04 {
              width: 100%;
              height: 836px;
              box-shadow: 0 8px 26px -4px hsla(0, 0%, 8%, 0.15),
                0 8px 9px -5px hsla(0, 0%, 8%, 0.06) !important;
              object-fit: cover;
              // margin-left: 3rem;
              // margin-right: -3rem;
              border-radius: var(--dl-radius-radius-radius75);
            }
            .text06 {
              width: 139px;
              height: 52px;
              display: flex;
              padding: var(--dl-space-space-unit);
              align-self: flex-end;
              margin-top: var(--dl-space-space-unitandahalfunit);
              align-items: flex-start;
              border-color: #cb0c9f;
              border-style: solid;
              border-width: 1px;
              border-radius: 0.25rem;
              margin-bottom: 8rem;
              flex-direction: column;
            }
            .container11 {
              margin: 0 auto;
              flex: 0 0 auto;
              // width: 0%;
              display: flex;
              position: relative;
              align-items: flex-start;
              flex-direction: column;
            }
            .image05 {
              width: 359px;
              height: 621px;
              align-self: center;
              box-shadow: 0 8px 26px -4px hsla(0, 0%, 8%, 0.15),
                0 8px 9px -5px hsla(0, 0%, 8%, 0.06) !important;
              margin-top: 8rem;
              object-fit: cover;
              margin-left: -1.5rem;
              border-radius: var(--dl-radius-radius-radius75);
              margin-bottom: var(--dl-space-space-tripleunit);
            }
            .site-footer {
              align-self: stretch;
              margin: 1rem 5% 2rem;
              padding: 3.5rem 1.5rem;
              border-radius: 24px;
              background: linear-gradient(120deg, #ff0080, #7928ca);
              text-align: center;
              color: #fff;
            }
            .site-footer h2 {
              color: #fff;
              font-size: clamp(1.6rem, 4vw, 2.2rem);
              margin-bottom: 0.25rem;
            }
            .social {
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              gap: 1rem;
              margin-top: 1.75rem;
            }
            .social a {
              width: 52px;
              height: 52px;
              border-radius: 50%;
              background: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              transition: transform 0.2s;
            }
            .social a:hover,
            .social a:focus-visible {
              transform: translateY(-3px);
            }
            .social img {
              width: 24px;
              height: 24px;
              object-fit: contain;
            }
            .journey {
              margin-bottom: clamp(3rem, 8vw, 5rem);
            }
            .studio-photo {
              display: block;
              width: 90%;
              height: auto;
              align-self: center;
              margin: 2rem 0 3rem;
              border-radius: 12px;
            }
            .container12 {
              width: 90%;
              display: flex;
              align-self: center;
              align-items: flex-start;
              flex-direction: column;
            }
            .text08 {
              color: rgb(37, 47, 64);
              font-weight: 700;
              white-space: normal;
              background-color: rgb(255, 255, 255);
            }
            .text09 {
              height: 284px;
            }
            .text10 {
              color: rgb(103, 116, 142);
              font-weight: 400;
              white-space: normal;
              background-color: rgb(255, 255, 255);
            }
            .testimonials {
              flex: 0 0 auto;
              width: 100%;
              display: flex;
              position: relative;
              align-items: center;
              flex-direction: column;
              justify-content: center;
              background-image: linear-gradient(310deg, #7928ca, #ff0080);
            }
            .bottom-wave-image {
              top: auto;
              left: auto;
              right: 0px;
              width: 100%;
              bottom: -5px;
              position: absolute;
              object-fit: cover;
            }
            .image06 {
              top: auto;
              left: 0px;
              right: 0px;
              width: 100%;
              bottom: auto;
              height: 100%;
              position: absolute;
              object-fit: cover;
            }
            .top-wave-image {
              top: -5px;
              left: auto;
              right: 0px;
              width: 100%;
              bottom: auto;
              position: absolute;
              object-fit: cover;
            }
            .container13 {
              width: 100%;
              height: 464px;
              display: flex;
              z-index: 1;
              max-width: 1320px;
              align-items: flex-start;
              padding-top: 15rem;
              padding-left: var(--dl-space-space-tripleunit);
              padding-right: var(--dl-space-space-tripleunit);
              flex-direction: row;
              padding-bottom: 15rem;
              justify-content: space-between;
            }
            .container14 {
              flex: 1;
              width: auto;
              height: auto;
              display: flex;
              align-items: space-between;
              flex-direction: column;
            }
            .container15 {
              height: 154px;
              display: flex;
              max-width: 600px;
              align-items: flex-start;
              margin-right: var(--dl-space-space-tripleunit);
              flex-direction: column;
            }
            .text13 {
              color: var(--dl-color-gray-white);
              padding-bottom: 33px;
            }
            .text14 {
              color: var(--dl-color-gray-white);
              opacity: 0.8;
              margin-bottom: var(--dl-space-space-doubleunit);
            }
            .text15 {
              display: inline;
              font-weight: 400;
              white-space: normal;
            }
            .logos {
              display: flex;
              align-items: flex-start;
              flex-direction: row;
              justify-content: space-between;
            }
            .container16 {
              flex: 0 0 auto;
              height: 157px;
              display: flex;
              // min-width: 400px;
              align-items: flex-start;
              padding-left: var(--dl-space-space-triplequarterunit);
              flex-direction: column;
              margin-top: -70px;
            }
            .container17 {
              width: 100%;
              border: 2px dashed rgba(120, 120, 120, 0.4);
              height: 185px;
              display: flex;
              align-items: flex-start;
              margin-bottom: var(--dl-space-space-tripleunit);
              flex-direction: row;
              justify-content: space-between;
            }
            .container18 {
              width: 100%;
              height: 100%;
              display: flex;
              align-items: center;
              margin-bottom: var(--dl-space-space-tripleunit);
              justify-content: strat;
              gap: 0.3rem;
              flex-wrap: wrap;
            }
            .container19 {
              width: 58px;
              height: 58px;
              padding: var(--dl-space-space-unit);
              object-fit: cover;
              border-radius: var(--dl-radius-radius-round);
              background-color: var(--dl-color-gray-white);
            }
            .image07 {
              width: 100%;
              object-fit: cover;
            }
            .link1 {
              display: contents;
            }
            .container20 {
              width: 58px;
              height: 58px;
              padding: var(--dl-space-space-unit);
              align-self: center;
              object-fit: cover;
              border-radius: var(--dl-radius-radius-round);
              text-decoration: none;
              background-color: var(--dl-color-gray-white);
            }
            .image08 {
              width: 100%;
            }
            .container21 {
              width: 58px;
              height: 58px;
              padding: var(--dl-space-space-unit);
              align-self: center;
              object-fit: cover;
              border-radius: var(--dl-radius-radius-round);
              background-color: var(--dl-color-gray-white);
            }
            .image09 {
              width: 100%;
            }
            .container22 {
              width: 58px;
              height: 58px;
              padding: var(--dl-space-space-unit);
              align-self: center;
              object-fit: cover;
              border-radius: var(--dl-radius-radius-round);
              background-color: var(--dl-color-gray-white);
            }
            .image10 {
              width: 100%;
            }
            .contaier {
              width: 100%;
              height: auto;
              display: flex;
              max-width: 1320px;
              align-items: center;
              padding-top: var(--dl-space-space-sixunits);
              padding-left: var(--dl-space-space-tripleunit);
              padding-right: var(--dl-space-space-tripleunit);
              flex-direction: column;
              padding-bottom: var(--dl-space-space-sixunits);
            }
            .container23 {
              display: flex;
              align-items: center;
              flex-direction: column;
            }
            .container24 {
              flex: 0 0 auto;
              width: 48px;
              height: 48px;
              display: flex;
              align-items: center;
              border-radius: var(--dl-radius-radius-radius75);
              flex-direction: column;
              justify-content: center;
              background-image: linear-gradient(310deg, #7928ca, #ff0080);
            }
            .icon {
              fill: var(--dl-color-gray-800);
              width: 24px;
              height: 24px;
            }
            .text16 {
              margin-top: var(--dl-space-space-unitandahalfunit);
              background-image: linear-gradient(310deg, #7928ca, #ff0080);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            }
            .text17 {
              color: rgb(203, 12, 159);
              white-space: normal;
              text-decoration: none;
            }
            .text18 {
              color: var(--dl-color-secondary-600);
              margin-bottom: var(--dl-space-space-halfunit);
            }
            .text19 {
              font-weight: 700;
              white-space: normal;
              background-color: rgb(255, 255, 255);
            }
            .text21 {
              color: rgb(103, 116, 142);
              display: inline;
              font-weight: 400;
              white-space: normal;
              background-color: rgb(255, 255, 255);
            }
            .container25 {
              flex: 0 0 auto;
              width: 100%;
              display: flex;
              margin-top: var(--dl-space-space-tripleunit);
              align-items: center;
              flex-direction: row;
              justify-content: center;
            }
            .container26 {
              display: flex;
              position: relative;
              box-shadow: 0 8px 26px -4px hsla(0, 0%, 8%, 0.15),
                0 8px 9px -5px hsla(0, 0%, 8%, 0.06) !important;
              transition: 0.3s;
              align-items: center;
              padding-top: var(--dl-space-space-sixunits);
              padding-left: var(--dl-space-space-sixunits);
              border-radius: var(--dl-radius-radius-radius1);
              padding-right: var(--dl-space-space-sixunits);
              flex-direction: column;
              padding-bottom: var(--dl-space-space-doubleunit);
              background-size: cover;
              justify-content: center;
              background-image: url("https://raw.githubusercontent.com/creativetimofficial/public-assets/master/soft-ui-design-system/assets/img/team-working.jpg");
              background-position: center;
            }
            .container26:hover {
              transform: scale(1.04);
            }
            .container27 {
              top: 0px;
              left: 0px;
              right: auto;
              width: 100%;
              bottom: auto;
              height: 100%;
              position: absolute;
              background: rgba(0, 0, 0, 0.4);
              border-radius: var(--dl-radius-radius-radius1);
            }
            .container28 {
              display: flex;
              z-index: 1;
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
            .icon2 {
              fill: var(--dl-color-gray-900);
              width: 30px;
              height: 30px;
              margin-bottom: var(--dl-space-space-tripleunit);
            }
            .text22 {
              color: var(--dl-color-gray-white);
              max-width: 200px;
              text-align: center;
              margin-bottom: var(--dl-space-space-unit);
            }
            .text23 {
              color: var(--dl-color-gray-white);
              margin-bottom: var(--dl-space-space-tripleunit);
            }
            .container29 {
              display: flex;
              align-items: flex-start;
              margin-left: var(--dl-space-space-fourunits);
              flex-direction: column;
            }
            .divider {
              flex: 0 0 auto;
              width: 90%;
              height: 1px;
              display: flex;
              opacity: 0.25;
              margin-top: 4rem;
              align-items: flex-start;
              border-radius: var(--dl-radius-radius-radius75);
              margin-bottom: 4rem;
              flex-direction: column;
              background-color: var(--dl-color-gray-700);
            }
            .container30 {
              flex: 0 0 auto;
              width: 100%;
              display: flex;
              margin-top: var(--dl-space-space-tripleunit);
              align-items: center;
              flex-direction: row;
              justify-content: center;
            }
            .container31 {
              display: flex;
              align-items: flex-start;
              margin-right: var(--dl-space-space-fourunits);
              flex-direction: column;
            }
            .container32 {
              display: flex;
              position: relative;
              box-shadow: 0 8px 26px -4px hsla(0, 0%, 8%, 0.15),
                0 8px 9px -5px hsla(0, 0%, 8%, 0.06) !important;
              transition: 0.3s;
              align-items: center;
              padding-top: var(--dl-space-space-sixunits);
              padding-left: var(--dl-space-space-sixunits);
              border-radius: var(--dl-radius-radius-radius1);
              padding-right: var(--dl-space-space-sixunits);
              flex-direction: column;
              padding-bottom: var(--dl-space-space-doubleunit);
              background-size: cover;
              justify-content: center;
              background-image: url("https://raw.githubusercontent.com/creativetimofficial/public-assets/master/soft-ui-design-system/assets/img/coffee-shop.jpg");
              background-position: center;
            }
            .container32:hover {
              transform: scale(1.04);
            }
            .container33 {
              top: 0px;
              left: 0px;
              right: auto;
              width: 100%;
              bottom: auto;
              height: 100%;
              position: absolute;
              background: rgba(0, 0, 0, 0.4);
              border-radius: var(--dl-radius-radius-radius1);
            }
            .container34 {
              display: flex;
              z-index: 1;
              align-items: center;
              flex-direction: column;
              justify-content: center;
            }
            .icon4 {
              fill: var(--dl-color-gray-900);
              width: 30px;
              height: 30px;
              margin-bottom: var(--dl-space-space-tripleunit);
            }
            .text26 {
              color: var(--dl-color-gray-white);
              max-width: 200px;
              text-align: center;
              margin-bottom: var(--dl-space-space-unit);
            }
            .text27 {
              color: var(--dl-color-gray-white);
              margin-bottom: var(--dl-space-space-tripleunit);
            }
            .iframe {
              width: 320px;
              height: 200px;
            }
            .cover {
              position: absolute;
              top: 0;
              right: 0;
              width: 50%;
            }
            .cover :global(img) {
              height: 80vh !important;
              object-fit: contain;
            }
            @media (max-width: 991px) {
              .cover {
                position: static;
                width: 100%;
              }
              .cover :global(img) {
                height: auto !important;
              }
              .hero {
                padding-left: var(--dl-space-space-tripleunit);
                padding-right: var(--dl-space-space-tripleunit);
              }
              .container01 {
                max-width: 960px;
              }
              .card {
                width: 100%;
              }
              .image03 {
                width: 633px;
              }
              .container07 {
                max-width: 960px;
                padding-left: var(--dl-space-space-doubleunit);
                padding-right: var(--dl-space-space-doubleunit);
              }
              .container08 {
                max-width: 80%;
              }
              .text04 {
                text-align: center;
              }
              .text06 {
                width: 50%;
              }
              .container13 {
                padding-left: var(--dl-space-space-doubleunit);
                padding-right: var(--dl-space-space-doubleunit);
                justify-content: center;
                display: flex;
                flex-direction: column;
              }
              .container14 {
                align-items: center;
              }
              .container15 {
                margin-right: 0px;
              }
              .container16 {
                // min-width: 300px;
              }
              .logos {
                display: block;
              }
              .contaier {
                padding-left: var(--dl-space-space-doubleunit);
                padding-right: var(--dl-space-space-doubleunit);
              }
              .container29 {
                width: 45%;
                margin-left: var(--dl-space-space-unit);
              }
              .container31 {
                width: 45%;
                margin-right: var(--dl-space-space-unit);
              }
            }
            @media (max-width: 767px) {
              .card {
                align-items: center;
              }
              .text02 {
                text-align: center;
                margin-right: 0px;
                padding-right: 0px;
              }
              .image {
                width: 40%;
              }
              .image01 {
                width: 40%;
              }
              .image02 {
                width: 40%;
              }
              .image03 {
                display: none;
              }
              .container07 {
                max-width: 720px;
              }
              .container09 {
                align-items: center;
                flex-direction: column;
              }
              .container10 {
                width: 80%;
                margin: 0 auto;
              }
              .image04 {
                margin-left: 0px;
                margin-right: 0px;
              }
              .text06 {
                width: 70%;
                align-self: center;
                margin-top: var(--dl-space-space-tripleunit);
                margin-bottom: var(--dl-space-space-tripleunit);
              }
              .container11 {
                width: 80%;
              }
              .image05 {
                display: none;
              }
              .container13 {
                padding-top: 12rem;
                padding-bottom: 12rem;
              }
              .container23 {
                width: 80%;
              }
              .text20 {
                text-align: center;
              }
              .container25 {
                flex-direction: column;
              }
              .container29 {
                width: 80%;
                margin-top: var(--dl-space-space-fourunits);
                align-items: center;
                margin-left: 0px;
              }
              .divider {
                margin-top: var(--dl-space-space-doubleunit);
                margin-bottom: var(--dl-space-space-doubleunit);
              }
              .container30 {
                margin-top: 0px;
                flex-direction: column;
              }
              .container31 {
                width: 80%;
                align-items: center;
                margin-right: 0px;
                margin-bottom: var(--dl-space-space-fourunits);
              }
            }
            @media (max-width: 479px) {
              .card {
                padding: var(--dl-space-space-unit);
              }
              .container04 {
                align-items: center;
                flex-direction: column;
              }
              .container05 {
                margin-right: 0px;
                margin-bottom: var(--dl-space-space-unit);
              }
              .container13 {
                padding-top: var(--dl-space-space-sixunits);
                padding-bottom: var(--dl-space-space-sixunits);
              }
              .text20 {
                text-align: center;
              }
              .mobile-padding {
                margin-top: 0;
              }
              .hide-mobile {
                display: none;
              }
            }
            @media (max-width: 767px) {
              .container07 {
                padding-left: 0;
                padding-right: 0;
              }
              .container09 {
                margin-left: 0;
                margin-right: 0;
              }
              .container11 {
                width: 100%;
              }
              .container12 {
                width: 100%;
                box-sizing: border-box;
                padding: 0 20px;
              }
              .studio-photo {
                width: calc(100% - 24px);
              }
              .site-footer {
                margin: 1rem 12px 2rem;
              }
              .social {
                gap: 0.6rem;
              }
              .social a {
                width: 48px;
                height: 48px;
              }
            }
            @media (max-width: 767px) {
              .hero {
                padding-left: 12px;
                padding-right: 12px;
              }
            }
            @media (max-width: 767px) {
              .cover {
                box-sizing: border-box;
                padding: 0 12px;
              }
              .cover :global(img) {
                border-radius: 12px;
              }
            }
            #bio,
            #about,
            :global(#media),
            :global(#music) {
              scroll-margin-top: 96px;
            }
            .container07 {
              padding-top: 24px;
              padding-bottom: 0;
            }
            .journey {
              margin-bottom: 4rem;
            }
            :global(section.music-section) {
              box-sizing: border-box;
              max-width: none !important;
              width: calc((min(100%, 1320px) - 96px) * 0.9);
              padding-left: 0 !important;
              padding-right: 0 !important;
            }
            @media (max-width: 991px) {
              :global(section.music-section) {
                width: calc((100% - 64px) * 0.9);
              }
            }
            @media (max-width: 767px) {
              :global(section.music-section) {
                width: calc(100% - 24px);
              }
            }
            @media (max-width: 767px) {
              .hero,
              .container01 {
                height: auto !important;
                min-height: 0 !important;
              }
              .hero {
                padding-top: 96px !important;
                padding-bottom: 16px !important;
              }
              .container01 {
                margin: 0 !important;
                padding-top: 0 !important;
                padding-bottom: 0 !important;
              }
              :global(.hero .card.mobile-first-div) {
                margin-top: 0 !important;
                margin-bottom: 0 !important;
              }
              .hero {
                padding-bottom: 24px !important;
              }
              .container04 {
                flex-direction: row !important;
                flex-wrap: nowrap !important;
                gap: 12px;
                width: 100%;
              }
              .container04 br {
                display: none;
              }
              .container04 img {
                margin: 0 !important;
                min-width: 0;
                width: auto !important;
              }
              .container04 img:nth-of-type(1) {
                height: 100px !important;
              }
              .container04 img:nth-of-type(2) {
                height: 60px !important;
              }
              .container04 img:nth-of-type(3) {
                height: 34px !important;
              }
            }
            @media (min-width: 992px) {
              .hero {
                box-sizing: border-box;
                height: auto;
                min-height: 100vh;
                padding-top: 96px;
                padding-bottom: 24px;
              }
              .container01 {
                height: auto;
                min-height: max(calc(100vh - 120px), 580px);
                margin-top: 0;
                margin-bottom: 0;
              }
              :global(.hero .card.mobile-first-div) {
                margin-top: 0;
                margin-bottom: 0;
              }
              .cover {
                top: 96px;
                right: max(24px, calc((100% - 1272px) / 2));
                width: calc(min(50%, 636px) - 16px);
                height: max(calc(100vh - 120px), 580px);
              }
              .cover :global(img) {
                height: 100% !important;
                object-fit: cover;
                border-radius: 16px;
              }
            }
            @media (min-width: 992px) {
              .container01 {
                height: max(calc(100vh - 120px), 580px);
              }
              :global(.hero .card.mobile-first-div) {
                box-sizing: border-box;
                width: calc((100% - 24px) * 0.382);
                height: max(calc(100vh - 120px), 580px) !important;
                flex-shrink: 0;
                padding: 24px;
                justify-content: center;
                overflow: hidden;
              }
              .cover {
                width: calc((min(100% - 48px, 1272px) - 24px) * 0.618);
              }
            }
            @media (min-width: 992px) {
              .hero,
              .container01 {
                max-width: 1848px;
              }
              .cover {
                right: max(24px, calc((100% - 1800px) / 2));
                width: calc((min(100% - 48px, 1800px) - 24px) * 0.618);
              }
              :global(.hero .card.mobile-first-div) {
                align-items: center;
                text-align: center;
              }
              :global(.hero .card h1) {
                font-size: clamp(2.5rem, min(4.2vw, 7.5vh), 5.5rem) !important;
                line-height: 1.2;
                text-align: center;
                margin: 0;
              }
              :global(.hero .card .button) {
                font-size: clamp(0.85rem, min(1.1vw, 2vh), 1.25rem) !important;
                padding: 1em 2em !important;
                white-space: nowrap;
              }
              .container02 {
                margin: 3vh 0;
              }
              .container04 img:nth-of-type(1) {
                height: min(13vw, 21vh) !important;
              }
              .container04 img:nth-of-type(2) {
                height: min(7vw, 12vh) !important;
              }
              .container04 img:nth-of-type(3) {
                height: min(4.2vw, 7.5vh) !important;
              }
            }
            @media (max-width: 767px) {
              :global(.hero .card h1:first-of-type) {
                font-size: 49.8px !important;
                line-height: 1.3 !important;
                padding-bottom: 2px;
              }
              :global(.hero .card h1:nth-of-type(2)) {
                font-size: 36px !important;
              }
            }
            @media (min-width: 992px) {
              :global(.hero .card.mobile-first-div) {
                container-type: inline-size;
              }
              :global(.hero .card h1:first-of-type) {
                font-size: min(17.2cqw, 13vh) !important;
                line-height: 1.25;
                white-space: nowrap;
              }
              :global(.hero .card h1:nth-of-type(2)) {
                font-size: min(12.43cqw, 9.39vh) !important;
                white-space: nowrap;
              }
              .container04 {
                flex-direction: row !important;
                flex-wrap: nowrap !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 3cqw;
                width: 100% !important;
                margin-top: 4vh;
              }
              .container04 br {
                display: none;
              }
              .container04 img {
                margin: 0 !important;
                min-width: 0;
                width: auto !important;
              }
              .container04 img:nth-of-type(1) {
                height: min(28cqw, 22vh) !important;
              }
              .container04 img:nth-of-type(2) {
                height: min(17cqw, 13.4vh) !important;
              }
              .container04 img:nth-of-type(3) {
                height: min(9.6cqw, 7.5vh) !important;
              }
            }
            @media (max-width: 767px) {
              .container04 {
                width: 250px !important;
                align-self: center;
                justify-content: center !important;
                gap: 8px;
              }
              .container04 img:nth-of-type(1) {
                height: 72px !important;
              }
              .container04 img:nth-of-type(2) {
                height: 43px !important;
              }
              .container04 img:nth-of-type(3) {
                height: 24px !important;
              }
            }
            @media (min-width: 992px) {
              .container07 {
                box-sizing: border-box;
                width: 100%;
                max-width: 1848px;
                padding-left: 24px;
                padding-right: 24px;
              }
              .container09 {
                width: 100%;
                margin-left: 0;
                margin-right: 0;
              }
              .container11 {
                width: 100%;
              }
              .container12 {
                width: 100%;
              }
              .container12 p,
              .container12 .text10 {
                font-size: clamp(1rem, 1.15vw, 1.35rem);
                line-height: 1.8;
              }
              .studio-photo {
                width: 100%;
              }
              .site-footer {
                margin-left: 0;
                margin-right: 0;
              }
              :global(section.music-section) {
                width: calc(min(100% - 48px, 1800px)) !important;
              }
              :global(#media) {
                max-width: calc((100vh - 120px) * 16 / 9);
                justify-self: center;
              }
            }
          `}
        </style>
      </div>
    </>
  );
};

export default Home;
