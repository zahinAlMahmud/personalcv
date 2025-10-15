import React from 'react'
import { about } from '../data/siteData'


export default function About() {
return (
<section className="py-12 bg-white">
<div className="container mx-auto px-6">
<h2 className="text-2xl font-semibold">About</h2>
<p className="mt-4 max-w-2xl">{about}</p>
</div>
</section>
)
}