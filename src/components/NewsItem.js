import React, { Component } from 'react'

export default class NewsItem extends Component {
 


  render() {
   let {title, description, imageUrl, newsurl} = this.props
    return (
      <div className="my-3">
                <div className="card" style={{width: "18rem"}}>
                    <img src={!imageUrl?"https://www.politico.com/dims4/default/resize/1200/quality/90/format/jpg?url=https%3A%2F%2Fstatic.politico.com%2F3e%2F63%2F8184f2234d7294c75731dbb156a2%2Fclimate-cars-emissions-18006.jpg":imageUrl} className="card-img-top" alt="..." />
                    <div className="card-body">
                      <h5 className="card-title">{title}</h5>
                      <p className="card-text">{description}</p>
                      <a href={newsurl} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">Read More</a>
                    </div>
                  </div>
                  </div>
                      )
                    }
                  }