'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {observe} from './performance-client.mjs';
export default function Performance(){
  const path=usePathname();
  useEffect(()=>observe(),[path]);
  return null;
}
