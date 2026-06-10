import { Component } from '@angular/core';
import { Card } from '../card/card';

@Component({
  selector: 'app-about',
  imports: [Card],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  cardData: any[]=[
    {
      id:1,
      title:"Mission",
     
     description:"To promote Kerala’s natural beauty, cultural heritage and sustainable tourism while preserving its traditions and environment.",
     image:"https://images.openai.com/static-rsc-4/nlQU8tnKHYWE_3VnihEhcJn3gEOfX3a3o4jwIaVoZz93kaT_yvBp6AlG8sabUm2xDiohcs0oG4_lygV0soGOQUZGz2IUX_i4O9Cu9SgzCQiR3m-zH4OUCVyE-QDgNVpUx1ZNQSngauPdHJmPtFmoi9d6wgtZ9ixS-V4PP27GEiT43EtAEr-JfhvP7YFA-wye?purpose=fullsize"
    },

    {
      id:2,
      title:"vision",
      description:"Our vision is to establish Kerala as a world-class tourism destination celebrated for its eco-friendly practices, hospitality, and unforgettable travel experiences.",
      image:"https://images.openai.com/static-rsc-4/e2omLE5Dv2H7s5W55QHI4jKjRtyyTTUJWI_wh126f10xk1n1RseMIEELs7jBeysw6v-hN9AuKt_jgUe8Fip_FJV0QaoGatG8dP0njxdSjBy-Cw3NApVhkQ_4zX6wJiq9FR8kkiskmb1wgju4o1PYrwPuDT5MaC8S1sg2CiPrm0XBhpqBNvPXLUcV1chUyee9?purpose=fullsize"
    },
    
    {
      id:3,
      title:"Who We Are",
      description:"Kerala, known as God's Own Country is a land of scenic backwaters, lush hills, golden beaches, and vibrant cultural traditions that attract visitors from across the globe.",
      image:"https://images.openai.com/static-rsc-4/hcaqy0825cGijK9M2hbfw2xIF5SJvhjstNqrMhqMSZXVds1u0hUB2ubx3lcHefA0N8Hj683yuQAY1FPcczQABUUGhST_TRYYL_MFZdHaKMz7E-5CoqlaKgKbzULpJYgp9_0lrQFnOOUw6IyJnhS3rcKjLWLNf8dSD7u6SqvQrgYcGApIHbDylO8rHp58M0WF?purpose=fullsize"
    },
    
    
  ]
}
