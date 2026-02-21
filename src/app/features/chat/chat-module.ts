import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChatRoutingModule } from './chat-routing-module';
import { Chat } from './chat/chat';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    Chat
  ],
  imports: [
    CommonModule,
    ChatRoutingModule,
    FormsModule,
   
  ]
})
export class ChatModule { }
