import { HttpUrlEncodingCodec } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class CustomHttpUrlEncodingCodecService extends HttpUrlEncodingCodec{
  override encodeValue(value: string): string {
      return super.encodeValue(value).replace('a','b');
  }
  override decodeValue(key: string): string {
      return super.decodeValue(key.replace('b','a'));
  }
}