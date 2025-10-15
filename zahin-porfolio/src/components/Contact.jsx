import React from 'react'
import { site } from '../data/siteData'


export default function Contact() {
return (
<section id="contact" className="py-12 bg-white">
<div className="container mx-auto px-6">
<h2 className="text-2xl font-semibold">Contact</h2>
<p className="mt-2">Email: <a href={`mailto:${site.email}`} className="text-indigo-600">{site.email}</a></p>
<p className="mt-1">Location: {site.location}</p>
</div>
</section>
)
}