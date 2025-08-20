import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { Message } from './Message';
import { Event } from './Event';
import { Review } from './Review';
import { Notification } from './Notification';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ nullable: true })
  profilePicture: string;

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ length: 10, default: 'en' })
  languagePreference: string;

  @OneToMany(() => Message, message => message.sender)
  sentMessages: Message[];

  @OneToMany(() => Message, message => message.receiver)
  receivedMessages: Message[];

  @OneToMany(() => Event, event => event.host)
  hostedEvents: Event[];

  @OneToMany(() => Review, review => review.reviewer)
  writtenReviews: Review[];

  @OneToMany(() => Review, review => review.reviewee)
  receivedReviews: Review[];

  @OneToMany(() => Notification, notification => notification.user)
  notifications: Notification[];
}