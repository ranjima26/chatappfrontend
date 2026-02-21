import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Observable } from 'rxjs';
//interface
export interface ChatMessage {
  id: number;
  sender: string
  // receiver: string
  message: string
}

@Injectable({
  providedIn: 'root',
})
export class Chatservice {
  constructor(private socket: Socket) { }

  //backend mssg
  sendMessage(msg: ChatMessage) :void{
    this.socket.emit('sendMessage', msg)
  }

  //listen mssg
  getMessage(): Observable<ChatMessage> {
    return this.socket.fromEvent<ChatMessage>('receiveMessage')
  }
 

}
