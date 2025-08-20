import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.writtenReviews)
  reviewer: User;

  @ManyToOne(() => User, user => user.receivedReviews)
  reviewee: User;

  @Column()
  rating: number;

  @Column('text')
  reviewText: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;
}