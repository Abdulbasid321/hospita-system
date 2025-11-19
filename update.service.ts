// async update(
//   id: string,
//   payload: UpdateContentDto,
// ): Promise<TServiceResponse<Content>> {
//   // --------------------------------------
//   // 1️⃣ Fetch existing content
//   // --------------------------------------
//   const content = await this.contentRepository.findById(id);
//   if (!content) throw new NotFoundException(`Content with ID ${id} not found`);

//   // --------------------------------------
//   // 2️⃣ Validate city and prepare city tag
//   // --------------------------------------
//   let city: City | null = null;

//   if (payload.cityId) {
//     city = await this.cityRepository.findById(payload.cityId);
//     if (!city) throw new BadRequestException('Invalid cityId');
//   }

//   // --------------------------------------
//   // 3️⃣ Prepare tag entities
//   // --------------------------------------
//   const tagEntities: Tag[] = [];

//   // convert tag strings → Tag entities
//   if (payload.tags?.length) {
//     for (const tagName of payload.tags) {
//       const tag = await this.tagService.createOrGetTag(tagName);
//       tagEntities.push(tag);
//     }
//   }

//   // Add city tag automatically (only if updating city)
//   if (city?.name && !payload.tags?.includes(city.name)) {
//     const cityTag = await this.tagService.createOrGetTag(city.name);
//     tagEntities.push(cityTag);
//   }

//   // --------------------------------------
//   // 4️⃣ Apply normal field updates
//   // --------------------------------------
//   const { contributorPhotos, ...otherFields } = payload;

//   // Apply updates to the loaded content object
//   Object.assign(content, otherFields);

//   // Replace tag relations
//   if (tagEntities.length > 0) {
//     content.tags = tagEntities;
//   }

//   // Save updated content
//   const savedContent = await this.contentRepository.save(content);

//   // --------------------------------------
//   // 5️⃣ Update contributor photos
//   // --------------------------------------
//   if (contributorPhotos?.length) {
//     // Remove old photos
//     await this.contentRepository.deleteContentImages(savedContent.id);

//     // Insert new photos
//     for (const url of contributorPhotos) {
//       await this.contentRepository.createContentImage({
//         contentId: savedContent.id,
//         url,
//       });
//     }
//   }

//   // --------------------------------------
//   // 6️⃣ Fetch full content with relations
//   // --------------------------------------
//   const updatedContent = await this.contentRepository.findByIdWithRelations(
//     savedContent.id,
//   );

//   return {
//     status: true,
//     message: 'Content updated successfully',
//     data: updatedContent,
//   };
// }





// // in repo

//   async findByIdWithRelations(id: string): Promise<Content | null> {
//   return this.contentRepository.findOne({
//     where: { id },
//     relations: ['tags', 'contentImages', 'category', 'user'],
//   });
// }
