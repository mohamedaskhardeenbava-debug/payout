import React from 'react'
import img1 from './1.avif'
import img2 from './2.avif'
import img3 from './3.avif'
import img4 from './4.avif'
import './Make.css'

export default function Make() {
  return (
    <section className="make-hero">

      <div className="line">
        <span>MAKE</span>
        <img src={img1} alt="" className="float-img" />
        <span>FINANCES</span>
      </div>

      <div className="line">
        <span>SEAMLESS AND</span>
        <img src={img2} alt="" className="float-img" />
        <span>SIMPLE</span>
      </div>

      <div className="line">
        <span>AUTOMATE</span>
        <img src={img3} alt="" className="float-img" />
        <span>TASKS</span>
      </div>

      <div className="line">
        <span>GROW</span>
        <img src={img4} alt="" className="float-img" />
        <span>WITH PAYOUTI</span>
      </div>

    </section>
  )
}
