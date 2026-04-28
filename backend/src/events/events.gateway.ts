import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private connectedClients = new Map<string, string>();

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
    this.connectedClients.set(client.id, 'Anonymous');
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
    this.connectedClients.delete(client.id);
  }

  @SubscribeMessage('joinPost')
  handleJoinPost(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { postId: string },
  ) {
    client.join(`post:${data.postId}`);
    console.log(`Client ${client.id} joined post:${data.postId}`);
    return { event: 'joined', data: { postId: data.postId } };
  }

  @SubscribeMessage('leavePost')
  handleLeavePost(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { postId: string },
  ) {
    client.leave(`post:${data.postId}`);
    console.log(`Client ${client.id} left post:${data.postId}`);
    return { event: 'left', data: { postId: data.postId } };
  }

  @SubscribeMessage('setAuthor')
  handleSetAuthor(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { authorName: string },
  ) {
    this.connectedClients.set(client.id, data.authorName);
    console.log(`Client ${client.id} set author name: ${data.authorName}`);
    return { event: 'authorSet', data: { authorName: data.authorName } };
  }

  // Broadcast new comment to all clients in the post room
  emitNewComment(postId: string, comment: any) {
    this.server.to(`post:${postId}`).emit('newComment', comment);
  }

  // Broadcast new like to all clients
  emitNewLike(targetId: string, targetType: string, likeCount: number) {
    if (targetType === 'post') {
      this.server.to(`post:${targetId}`).emit('likeUpdated', { targetId, targetType, likeCount });
    } else {
      this.server.emit('commentLikeUpdated', { targetId, targetType, likeCount });
    }
  }
}