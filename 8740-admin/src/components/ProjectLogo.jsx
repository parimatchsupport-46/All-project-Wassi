import React from 'react';
import parimatch from '../assets/project-logos/parimatch.png';
import starkbet from '../assets/project-logos/starkbet.png';
import crorebet from '../assets/project-logos/crorebet.png';
import {projectName} from '../lib/data';

const logos={parimatch,starkbet,crorebet};
export default function ProjectLogo({project,small=false}){
 const src=logos[project];
 return src?<img className={'project-brand-logo'+(small?' project-brand-logo-small':'')} src={src} alt={projectName(project)+' logo'}/>:<span className="project-placeholder" aria-hidden="true">?</span>;
}
