import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CrawlLogDocument = CrawlLogSnapshot & Document;

@Schema({ timestamps: true, collection: 'crawl_log_snapshots' })
export class CrawlLogSnapshot {
  @Prop({ required: true, enum: ['deposit', 'withdraw'] })
  jobType: string;

  @Prop({ required: true })
  lastUpdatedTime: Date;

  @Prop({ required: true, enum: ['success', 'failed', 'running'] })
  status: string;

  @Prop()
  errorMessage?: string;
}

export const CrawlLogSnapshotSchema = SchemaFactory.createForClass(CrawlLogSnapshot);
