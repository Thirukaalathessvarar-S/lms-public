import {formatClock} from '../../utils/format.ts'
import {Button} from './Button.tsx'
import type {VideoControlsProps} from '../../interfaces/types.ts'

export function VideoControls({isPlaying , isMuted , time , duration , speed , onToggle , onSeek , onMute , onSpeed , onFull} : VideoControlsProps){
    return(
        <div className="flex flex-col gap-[6px] py-[10px] px-[14px]">
            <input type="range" title="Position in the video" min={0} max={Math.floor(duration)} step={1} value={Math.floor(time)} onChange={(event)=>onSeek(Number(event.target.value))} className="range"></input>
            <div className="flex flex-wrap justify-between items-center">
                <div className="flex items-center">
                    <Button label="" icon={isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play'} title={isPlaying ? 'Pause' : 'Play'} variant="btn-icon btn-icon-dark" onClick={onToggle}></Button>
                    <Button label="" icon="fa-solid fa-rotate-left" title="Back 10 seconds" variant="btn-icon btn-icon-dark" onClick={()=>onSeek(time - 10)}></Button>
                    <Button label="" icon={isMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high'} title={isMuted ? 'Sound on' : 'Sound off'} variant="btn-icon btn-icon-dark" onClick={onMute}></Button>
                    <span className="small-text on-dark-title whitespace-nowrap">{formatClock(time)} / {formatClock(duration)}</span>
                </div>
                <div className="flex items-center">
                    <Button label={`${speed}x`} title="Playback speed" variant="btn-icon btn-icon-dark video-speed" onClick={onSpeed}></Button>
                    <Button label="" icon="fa-solid fa-expand" title="Full screen" variant="btn-icon btn-icon-dark" onClick={onFull}></Button>
                </div>
            </div>
        </div>
    )
}
