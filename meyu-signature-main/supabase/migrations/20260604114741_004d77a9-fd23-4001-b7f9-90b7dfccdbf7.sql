
CREATE POLICY "product_media_read_authenticated" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'product-media');

CREATE POLICY "product_media_vendor_write" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-media' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "product_media_vendor_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'product-media' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "product_media_vendor_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'product-media' AND (storage.foldername(name))[1] = auth.uid()::text);
