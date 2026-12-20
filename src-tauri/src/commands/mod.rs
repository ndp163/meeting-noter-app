mod caption;
mod detection;
mod diarization;
mod mlx;
pub mod settings;
mod setup;
mod summary;
mod transcription;
mod translate;
pub mod meetings;

pub use caption::{hide_caption_window, set_caption_click_through, show_caption_window};

pub use detection::{meeting_detection_status, start_recording_from_alert, dismiss_alert};

pub use diarization::diarize_meeting;

pub use mlx::{delete_local_model, download_local_model, local_model_available};

pub use settings::{
    get_summary_provider, set_summary_provider, get_translate_config, set_translate_config,
    get_retention_days, set_retention_days,
};

pub use translate::{translate_status, translate_download};

pub use setup::{
    cancel_download_language, delete_language, download_language, installed_languages,
    models_manifest_url, models_ready,
};

pub use summary::{claude_available, generate_title, summarize_meeting, translate_summary};

pub use transcription::{
    start_transcription,
    stop_transcription,
    set_capture_sources,
    transcription_status,
};

pub use meetings::{
    get_meetings,
    get_meeting_detail,
    save_meeting,
    delete_meeting,
    delete_meetings,
    purge_expired_meetings,
    get_meeting_audio_path,
    get_recordings_dir_info,
    pick_folder,
    set_recordings_dir,
    open_recordings_dir,
    reveal_meeting_audio,
};

