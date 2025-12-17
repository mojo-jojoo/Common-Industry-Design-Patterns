class VideoPlayer {
    play(video) {
        console.log(`Playing ${video}`);
    }
}

class AudioPlayer {
    play(audio) {
        console.log(`Playing ${audio}`);
    }
}

class SubtitleService {
    load(sub) {
        console.log(`Loading ${sub} subtitles`);
    }
}

class MediaFacade {
    constructor() {
        this.video = new VideoPlayer();
        this.audio = new AudioPlayer();
        this.subtitle = new SubtitleService();
    }
    
    playMovie(movie, audioTrack, subtitle) {
        console.log("Starting movie...");
        this.video.play(movie);
        this.audio.play(audioTrack);
        this.subtitle.load(subtitle);
        console.log("Movie playing!");
    }
}

const media = new MediaFacade();
media.playMovie("Avatar", "English", "Urdu");