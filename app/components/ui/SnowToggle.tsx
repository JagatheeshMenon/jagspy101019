'use client';

import {useSnow} from '../effects/SnowContext';

// Header button that switches the falling snow on or off.
export default function SnowToggle(){
 const {on, toggle} = useSnow();
 return <button type="button" className="snow-toggle" aria-pressed={on} aria-label={'Snowfall '+(on ? 'on' : 'off')} onClick={toggle}>
  <span aria-hidden="true">❄</span><span className="snow-toggle-label">Snow {on ? 'on' : 'off'}</span>
 </button>;
}
