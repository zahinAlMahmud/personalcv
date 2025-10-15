import React from 'react'
import { skills } from '../data/siteData'


export default function Skills() {
return (
<section className="py-12 bg-gray-50">
<div className="container mx-auto px-6">
<h2 className="text-2xl font-semibold">Skills</h2>
<div className="mt-4 flex flex-wrap gap-3">
{skills.map((s, i) => (
<span key={i} className="px-3 py-1 rounded bg-white shadow">{s}</span>
))}
</div>
</div>
</section>
)
}