import { AfterViewChecked, Component, ElementRef, OnInit, ViewChild,  } from '@angular/core';
import { ChatMessage } from './chatservice';
import { Chatservice } from './chatservice';

// export interface ChatMessage {
//   id: number;         
//   sender: string;    
//   receiver?: string;  
//   message: string;    
// }

@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat implements OnInit, AfterViewChecked {
//  users: string[] = ['Alice', 'Bob', 'Charlie']; 
//   selectedUser: string | null = null;

  // messages: ChatMessage[] = []; 
  // newMessage: string = '';
  // currentUser: string = 'Me'; 

  // constructor() {}

  
  // selectUser(user: string) {
  //   this.selectedUser = user;
  //   this.messages = []; 
  // }

  // Send a message
  // sendMessage() {
  //   if (!this.newMessage.trim() || !this.selectedUser) return;

  //   const message: ChatMessage = {
  //     id: Date.now(),       
  //     sender: this.currentUser,
  //     receiver: this.selectedUser,
  //     message: this.newMessage
  //   };

  //   this.messages.push(message); 
  //   this.newMessage = '';      
  // }

  // Delete a message
  // deleteMessage(msgId: number) {
  //   if (confirm('Are you sure you want to delete this message?')) {
  //     this.messages = this.messages.filter(msg => msg.id !== msgId);
  //   }
  // }

  messages: ChatMessage[] = [];
  newMessage: string = '';
  currentUser: any;

  @ViewChild('messagesContainer')
  private messagesContainer!: ElementRef;

  constructor(private chatService: Chatservice) {}

  ngOnInit(): void {

    // Get logged-in user
    this.currentUser = JSON.parse(sessionStorage.getItem('user')!);

    // Listen for incoming messages
    this.chatService.getMessage().subscribe((msg: ChatMessage) => {
      this.messages.push(msg);
    });
  }

  sendMessage(): void {
    if (!this.newMessage.trim()) return;

    const msg: ChatMessage = {
      id: Date.now(),
      sender: this.currentUser?.username || 'Guest',
      message: this.newMessage
    };

    this.chatService.sendMessage(msg);
    this.newMessage = '';
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      this.messagesContainer.nativeElement.scrollTop =
        this.messagesContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
