import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export class Admin {
  @PrimaryGeneratedColumn()
      id: number

  @Column()
      name: string

  @Column()
      email: string

  @Column()
      phoneNumber: number

  @Column()
      role: string

  @Column()
      password: string

  @Column()
      photo: string

  @Column()
      desc: string
}
